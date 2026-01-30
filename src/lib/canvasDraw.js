export const drawSlide = (ctx, slide, width, height) => {
    // Clear background
    ctx.fillStyle = '#1a1d24'; // var(--bg-secondary)
    ctx.fillRect(0, 0, width, height);

    if (slide.layout === 'messenger') {
        drawMessenger(ctx, slide, width, height);
    } else if (slide.layout === 'cinema') {
        drawCinema(ctx, slide, width, height);
    }
};

const drawMessenger = (ctx, slide, width, height) => {
    const padding = 40;
    const avatarSize = 100; // Larger for vertical
    const gap = 32;

    // Avatar
    ctx.fillStyle = '#6b7280'; // var(--text-muted)
    ctx.beginPath();
    ctx.arc(padding + avatarSize / 2, padding + avatarSize / 2 + 100, avatarSize / 2, 0, Math.PI * 2); // Offset Y slightly
    ctx.fill();

    // Bubble Background setup
    const bubbleX = padding + avatarSize + gap;
    const bubbleY = padding + 100;
    const maxBubbleWidth = width - bubbleX - padding * 2;

    // Text Styling
    const fontSize = 48; // Larger font for 1080p
    ctx.font = `${fontSize}px "Pretendard", sans-serif`;
    ctx.fillStyle = '#ffffff'; // var(--text-primary)
    ctx.textBaseline = 'top';

    // Text Wrapping
    const text = slide.text;
    const lines = wrapText(ctx, text, maxBubbleWidth - 60); // padding inside bubble

    // Draw Bubble Background
    const lineHeight = fontSize * 1.4;
    const bubbleHeight = (lines.length * lineHeight) + 60;
    // Calculate max width of actual lines to shrink bubble if text is short
    const maxLineWidth = lines.reduce((max, line) => Math.max(max, ctx.measureText(line).width), 0);
    const bubbleWidth = maxLineWidth + 60;

    ctx.fillStyle = '#272b36'; // var(--bg-tertiary)
    roundRect(ctx, bubbleX, bubbleY, bubbleWidth, bubbleHeight, { tl: 4, tr: 32, br: 32, bl: 32 });
    ctx.fill();

    // Draw Text
    ctx.fillStyle = '#ffffff';
    lines.forEach((line, i) => {
        ctx.fillText(line, bubbleX + 30, bubbleY + 30 + (i * lineHeight));
    });
};

const drawCinema = (ctx, slide, width, height) => {
    // Clear bg with darker color for cinema
    ctx.fillStyle = '#0f1115'; // Darker
    ctx.fillRect(0, 0, width, height);

    const fontSize = 64; // Big font
    ctx.font = `bold ${fontSize}px "Pretendard", sans-serif`;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Shadow
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 8;

    const lines = wrapText(ctx, slide.text, width - 120);
    const lineHeight = fontSize * 1.5;
    const totalHeight = lines.length * lineHeight;
    const startY = (height - totalHeight) / 2 + (lineHeight / 2);

    lines.forEach((line, i) => {
        ctx.fillText(line, width / 2, startY + (i * lineHeight));
    });

    // Reset shadow
    ctx.shadowColor = 'transparent';
    ctx.textAlign = 'left'; // Reset alignment
};

// Helper: Text Wrapping with word preservation if possible
const wrapText = (ctx, text, maxWidth) => {
    // Check if CJK (Korean) exists, if so use char splitting as safe default
    // For mixed content, simpler logic:

    let lines = [];
    let currentLine = '';

    // We can treat strings as char arrays for strict wrapping to avoid overflow
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const testLine = currentLine + char;
        const metrics = ctx.measureText(testLine);

        if (metrics.width > maxWidth && i > 0) {
            lines.push(currentLine);
            currentLine = char;
        } else {
            currentLine = testLine;
        }
    }
    if (currentLine) lines.push(currentLine);

    return lines;
};

// Helper: Rounded Rect
const roundRect = (ctx, x, y, width, height, radius) => {
    if (typeof radius === 'undefined') {
        radius = 5;
    }
    if (typeof radius === 'number') {
        radius = { tl: radius, tr: radius, br: radius, bl: radius };
    } else {
        var defaultRadius = { tl: 0, tr: 0, br: 0, bl: 0 };
        for (var side in defaultRadius) {
            radius[side] = radius[side] || defaultRadius[side];
        }
    }
    ctx.beginPath();
    ctx.moveTo(x + radius.tl, y);
    ctx.lineTo(x + width - radius.tr, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius.tr);
    ctx.lineTo(x + width, y + height - radius.br);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius.br, y + height);
    ctx.lineTo(x + radius.bl, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius.bl);
    ctx.lineTo(x, y + radius.tl);
    ctx.quadraticCurveTo(x, y, x + radius.tl, y);
    ctx.closePath();
}
