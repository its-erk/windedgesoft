'use strict';

function drawResponse(canvas) {
    let series;
    try {
        series = JSON.parse(canvas.dataset.series);
    } catch {
        return;
    }
    if (!Array.isArray(series) || !series.some(p => Number.isFinite(p.ms))) return;
    const gapSeconds = Number(canvas.dataset.gapSeconds) || 180;
    const draw = () => {
        const width = Math.max(100, canvas.clientWidth);
        const height = 246;
        const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.scale(dpr, dpr);
        const style = getComputedStyle(canvas);
        const ink = style.getPropertyValue('--accent').trim() || '#116d72';
        const muted = style.getPropertyValue('--muted').trim() || '#68798a';
        const line = style.getPropertyValue('--line').trim() || '#e1e7ee';
        const left = 50, right = 13, top = 16, bottom = 38;
        const plotWidth = Math.max(1, width - left - right);
        const plotHeight = height - top - bottom;
        const values = series.filter(p => Number.isFinite(p.ms)).map(p => p.ms);
        const max = Math.max(...values, 1);
        const scaleMax = Math.max(4, Math.ceil(max / 4) * 4);
        const start = series[0].t;
        const end = series.at(-1).t;
        const x = t => end === start ? left + plotWidth / 2 : left + (t - start) / (end - start) * plotWidth;
        const y = ms => top + (1 - ms / scaleMax) * plotHeight;
        ctx.font = '11px system-ui, sans-serif';
        ctx.textBaseline = 'middle';
        ctx.textAlign = 'right';
        for (let i = 0; i <= 4; i++) {
            const val = scaleMax * i / 4;
            const pos = y(val);
            ctx.strokeStyle = line;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(left, pos); ctx.lineTo(width - right, pos); ctx.stroke();
            ctx.fillStyle = muted;
            ctx.fillText(val.toLocaleString(undefined, {maximumFractionDigits: 0}), left - 7, pos);
        }
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.beginPath();
        let previous = null;
        for (const point of series) {
            if (!Number.isFinite(point.ms)) { previous = null; continue; }
            if (previous && point.t - previous.t <= gapSeconds) ctx.lineTo(x(point.t), y(point.ms));
            else ctx.moveTo(x(point.t), y(point.ms));
            previous = point;
        }
        ctx.stroke();
        ctx.fillStyle = ink;
        for (const point of series) {
            if (!Number.isFinite(point.ms)) continue;
            ctx.beginPath(); ctx.arc(x(point.t), y(point.ms), 2.8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = muted;
        ctx.textAlign = 'left';
        ctx.fillText(series[0].label, left, height - 15);
        if (end !== start) {
            const label = series.at(-1).label;
            ctx.textAlign = 'right';
            // Avoid overlapping the date labels on narrow screens.
            const available = width - left - right;
            if (available >= ctx.measureText(series[0].label).width + ctx.measureText(label).width + 10) {
                ctx.fillText(label, width - right, height - 15);
            }
        }
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas.parentElement);
    return () => observer.disconnect();
}
