const MS_PER_DAY = 1000 * 60 * 60 * 24;
const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const daysBetween = (a, b) => Math.round((b - a) / MS_PER_DAY);
const pad = n => String(n).padStart(2, '0');

function formatDate(d) {
    return `${d.getDate()}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

function formatTime(d) {
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function dayLabel(d) {
    const diff = daysBetween(startOfDay(d), startOfDay(new Date()));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    return formatDate(d);
}

function render() {
    let prevDay = null;
    const msgs = document.getElementsByClassName('chat-msg');

    for (const m of msgs) {
        const date = new Date(m.dataset.timestamp);
        const dayKey = formatDate(date);

        const time = m.querySelector('.msg-time');
        if (time) time.textContent = formatTime(date);

        if (dayKey !== prevDay) {
            const div = document.createElement('div');
            div.className = 'text-center text-secondary small mt-3';
            div.textContent = `---- ${dayLabel(date)} ----`;
            m.before(div);

            m.querySelector('.sender-name')?.classList.remove('d-none');
            prevDay = dayKey;
        }
    }
}

document.addEventListener('DOMContentLoaded', render);