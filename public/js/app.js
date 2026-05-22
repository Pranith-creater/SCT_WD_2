class Stopwatch {
  constructor() {
    this.time = 0;
    this.isRunning = false;
    this.isPaused = false;
    this.intervalId = null;
    this.laps = [];

    this.minutesDisplay = document.getElementById('minutes');
    this.secondsDisplay = document.getElementById('seconds');
    this.millisecondsDisplay = document.getElementById('milliseconds');
    this.statusIndicator = document.getElementById('statusIndicator');
    this.timeDisplay = document.getElementById('timeDisplay');

    this.startBtn = document.getElementById('startBtn');
    this.pauseBtn = document.getElementById('pauseBtn');
    this.resetBtn = document.getElementById('resetBtn');
    this.lapBtn = document.getElementById('lapBtn');

    this.lapsContainer = document.getElementById('lapsContainer');
    this.lapSummary = document.getElementById('lapSummary');
    this.elapsedStat = document.getElementById('elapsedStat');
    this.bestStat = document.getElementById('bestStat');
    this.lapCountStat = document.getElementById('lapCountStat');
    this.clearLapsBtn = document.getElementById('clearLapsBtn');
    this.exportLapsBtn = document.getElementById('exportLapsBtn');
    this.themeToggle = document.getElementById('themeToggle');
    this.themeBtnLabel = document.getElementById('themeBtnLabel');

    this.init();
  }

  init() {
    this.startBtn.addEventListener('click', () => this.start());
    this.pauseBtn.addEventListener('click', () => this.pause());
    this.resetBtn.addEventListener('click', () => this.reset());
    this.lapBtn.addEventListener('click', () => this.recordLap());
    this.clearLapsBtn.addEventListener('click', () => this.clearLaps());
    this.exportLapsBtn.addEventListener('click', () => this.exportLaps());
    this.themeToggle.addEventListener('click', () => this.toggleTheme());

    document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));

    this.loadLapsFromStorage();
    this.initializeTheme();
    this.updateDisplay();
    this.updateSummary();
    this.updateButtonStates();
  }

  handleKeyboardShortcuts(event) {
    if (event.target.matches('input, textarea')) return;

    switch (event.code) {
      case 'Space':
        event.preventDefault();
        if (this.isRunning) this.pause();
        else this.start();
        break;
      case 'KeyR':
        event.preventDefault();
        this.reset();
        break;
      case 'KeyL':
        if (this.isRunning) {
          event.preventDefault();
          this.recordLap();
        }
        break;
    }
  }

  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    this.isPaused = false;
    const startTime = Date.now() - this.time;

    this.intervalId = setInterval(() => {
      this.time = Date.now() - startTime;
      this.updateDisplay();
    }, 10);

    this.updateStatusIndicator();
    this.updateButtonStates();
  }

  pause() {
    if (!this.isRunning) return;

    this.isRunning = false;
    this.isPaused = true;
    clearInterval(this.intervalId);
    this.updateStatusIndicator();
    this.updateButtonStates();
  }

  reset() {
    if (this.isRunning) clearInterval(this.intervalId);

    this.time = 0;
    this.isRunning = false;
    this.isPaused = false;
    this.updateDisplay();
    this.updateStatusIndicator();
    this.updateButtonStates();
    this.updateSummary();
  }

  recordLap() {
    if (!this.isRunning) return;

    this.laps.push({
      number: this.laps.length + 1,
      time: this.time,
      timestamp: Date.now()
    });

    this.renderLaps();
    this.saveLapsToStorage();
    this.updateSummary();
    this.updateButtonStates();
  }

  clearLaps() {
    if (this.laps.length === 0) return;
    if (!confirm('Clear all lap times?')) return;

    this.laps = [];
    this.renderLaps();
    this.saveLapsToStorage();
    this.updateSummary();
    this.updateButtonStates();
  }

  updateDisplay() {
    const minutes = Math.floor(this.time / 60000);
    const seconds = Math.floor((this.time % 60000) / 1000);
    const milliseconds = Math.floor((this.time % 1000) / 10);

    this.minutesDisplay.textContent = String(minutes).padStart(2, '0');
    this.secondsDisplay.textContent = String(seconds).padStart(2, '0');
    this.millisecondsDisplay.textContent = String(milliseconds).padStart(2, '0');

    if (this.elapsedStat) {
      this.elapsedStat.textContent = this.formatTime(this.time);
    }
  }

  getLapSplits() {
    return this.laps.map((lap, index) => {
      const previous = index > 0 ? this.laps[index - 1].time : 0;
      return lap.time - previous;
    });
  }

  updateStatusIndicator() {
    this.statusIndicator.classList.remove('is-running', 'is-paused');

    if (this.isRunning) {
      this.statusIndicator.textContent = 'Running';
      this.statusIndicator.classList.add('is-running');
      this.timeDisplay.classList.add('is-running');
    } else if (this.isPaused) {
      this.statusIndicator.textContent = 'Paused';
      this.statusIndicator.classList.add('is-paused');
      this.timeDisplay.classList.remove('is-running');
    } else {
      this.statusIndicator.textContent = 'Ready';
      this.timeDisplay.classList.remove('is-running');
    }
  }

  updateThemeButton() {
    const light = document.body.classList.contains('light-theme');
    const label = light ? 'Dark' : 'Light';
    if (this.themeBtnLabel) this.themeBtnLabel.textContent = label;
    else if (this.themeToggle) this.themeToggle.textContent = label;
  }

  updateButtonStates() {
    const startLabel = this.isPaused && !this.isRunning ? 'Resume' : 'Start';
    const labelEl = this.startBtn.querySelector('.btn-label');
    if (labelEl) labelEl.textContent = startLabel;
    else this.startBtn.textContent = startLabel;
    this.startBtn.disabled = this.isRunning;
    this.pauseBtn.disabled = !this.isRunning;
    this.lapBtn.disabled = !this.isRunning;
    this.clearLapsBtn.disabled = this.laps.length === 0;
    this.exportLapsBtn.disabled = this.laps.length === 0;
  }

  renderLaps() {
    if (this.laps.length === 0) {
      this.lapsContainer.innerHTML =
        '<p class="laps-empty">Start the timer and press Lap to record split times.</p>';
      return;
    }

    const splits = this.getLapSplits();
    const bestSplit = Math.min(...splits);

    const rows = this.laps
      .map((lap, index) => {
        const split = splits[index];
        const isBest = split === bestSplit && this.laps.length > 1;

        return `
          <div class="lap-row${isBest ? ' is-best' : ''}">
            <span class="lap-index">${lap.number}</span>
            <span class="lap-split">${this.formatTime(split)}</span>
            <span class="lap-total">${this.formatTime(lap.time)}</span>
          </div>
        `;
      })
      .reverse()
      .join('');

    this.lapsContainer.innerHTML = `
      <div class="laps-table-head">
        <span>#</span>
        <span>Split</span>
        <span class="lap-total-head">Total</span>
      </div>
      ${rows}
    `;
  }

  updateSummary() {
    const count = this.laps.length;

    if (this.lapCountStat) {
      this.lapCountStat.textContent = String(count);
    }

    if (this.laps.length === 0) {
      if (this.lapSummary) this.lapSummary.textContent = 'No laps recorded';
      if (this.bestStat) this.bestStat.textContent = '—';
      return;
    }

    const splits = this.getLapSplits();
    const best = Math.min(...splits);

    if (this.bestStat) this.bestStat.textContent = this.formatTime(best);
    if (this.lapSummary) {
      this.lapSummary.textContent =
        count === 1
          ? `1 lap recorded`
          : `${count} laps recorded`;
    }
  }

  exportLaps() {
    if (this.laps.length === 0) return;

    const rows = ['Lap,Split,Total,Recorded'];
    const splits = this.getLapSplits();

    this.laps.forEach((lap, index) => {
      rows.push(
        `${lap.number},${this.formatTime(splits[index])},${this.formatTime(lap.time)},${new Date(lap.timestamp).toISOString()}`
      );
    });

    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `laps-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  formatTime(ms) {
    const m = Math.floor(ms / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const cs = Math.floor((ms % 1000) / 10);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
  }

  saveLapsToStorage() {
    try {
      localStorage.setItem('stopwatch-laps', JSON.stringify(this.laps));
    } catch (e) {
      console.error('Could not save laps', e);
    }
  }

  loadLapsFromStorage() {
    try {
      const data = localStorage.getItem('stopwatch-laps');
      if (data) {
        this.laps = JSON.parse(data);
        this.renderLaps();
        this.updateSummary();
        this.updateButtonStates();
      }
    } catch (e) {
      console.error('Could not load laps', e);
    }
  }

  initializeTheme() {
    const light = localStorage.getItem('stopwatch-theme') === 'light';
    if (light) document.body.classList.add('light-theme');
    this.updateThemeButton();
    this.setThemeColor(light);
  }

  toggleTheme() {
    const light = document.body.classList.toggle('light-theme');
    localStorage.setItem('stopwatch-theme', light ? 'light' : 'dark');
    this.updateThemeButton();
    this.setThemeColor(light);
  }

  setThemeColor(light) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? '#f4f6fa' : '#0a0e17';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.stopwatch = new Stopwatch();
});
