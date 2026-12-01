let color_divs = [
    document.getElementById("color0"),
    document.getElementById("color1"),
    document.getElementById("color2"),
    document.getElementById("color3"),
    document.getElementById("color4")
]

let colors = [
    "",
    "",
    "",
    "",
    ""
]

const schemes = [
    [-40, -20, 0, 20, 40],     // analogická
    [0, 15, 30, 180, 195],     // komplementární
    [0, 120, 240, 20, 140],    // triáda
    [0, 150, 210, 15, -15]     // split-complementary
];

function rand(min, max) {
    return min + Math.random() * (max - min);
}

function hsl_to_hex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s /= 100;
    l /= 100;
    const k = n => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [f(0), f(8), f(4)]
        .map(x => Math.round(x * 255).toString(16).padStart(2, "0"))
        .join("");
}

function text_color_for(hex) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.55 ? "#000" : "#fff";
}

function generate_palette(count) {
    const base_hue = rand(0, 360);
    const base_sat = rand(45, 80);
    const offsets = schemes[Math.floor(Math.random() * schemes.length)];

    let palette = [];
    for (let i = 0; i < count; i++) {
        palette.push({
            h: base_hue + offsets[i % offsets.length] + rand(-6, 6),
            s: Math.max(20, Math.min(95, base_sat + rand(-12, 12))),
            l: 25 + (60 / (count - 1)) * i + rand(-4, 4)
        });
    }

    palette.sort((a, b) => a.l - b.l);
    return palette.map(c => hsl_to_hex(c.h, c.s, c.l));
}

function generate_random(max) {
    return Math.floor(Math.random() * max);
}

function build_colors() {
    colors = generate_palette(colors.length);

    for (let i = 0; i < colors.length; i++) {
        color_divs[i].style.backgroundColor = "#" + colors[i];
        color_divs[i].innerHTML = "<p class=\"color_code\">#" + colors[i] + "</p>";
        color_divs[i].style.color = text_color_for(colors[i]);
    }
}