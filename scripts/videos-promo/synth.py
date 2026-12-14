# Musique originale + bruitages synthétisés (aucun échantillon externe)
import numpy as np, json, sys, subprocess
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000
BPM = 120; BEAT = 60 / BPM; BAR = 4 * BEAT
rng = np.random.default_rng(7)

def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def env_exp(n, k): return np.exp(-np.arange(n) / SR * k)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def saw(f, n, ph=0):
    t = np.arange(n) / SR; return 2 * ((t * f + ph) % 1) - 1
def add(buf, x, at, g=1.0):
    i = int(round(at * SR))
    if i >= len(buf): return
    if i < 0: x = x[-i:]; i = 0
    m = min(len(x), len(buf) - i); buf[i:i + m] += g * x[:m]

def kick():
    n = int(.45 * SR); t = np.arange(n) / SR
    f = 46 + 110 * np.exp(-t * 32); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) * np.exp(-t * 6.5); x[:120] += np.linspace(.6, 0, 120) * rng.standard_normal(120) * .5
    return np.tanh(x * 1.6)
def clap():
    n = int(.35 * SR); x = np.zeros(n); nz = rng.standard_normal(n)
    for k, d in enumerate([0, .011, .022]):
        i = int(d * SR); e = env_exp(n - i, 40 if k < 2 else 13); x[i:] += nz[i:] * e
    return bp(x, 900, 3200) * .9
def hat(open_=False):
    n = int((.22 if open_ else .05) * SR)
    return hp(rng.standard_normal(n), 7500, 4) * env_exp(n, 14 if open_ else 70) * .5
def pluck(m, d=.28):
    n = int(d * SR); t = np.arange(n) / SR; f = mtof(m)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) + .25 * saw(f, n)) * np.exp(-t * 13)
    return lp(x, 3800)
def reverb(x, secs=1.6, mix=.25):
    n = int(secs * SR); ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * (6.9 / secs))
    ir = lp(ir, 5000); ir /= np.sqrt((ir ** 2).sum())
    return x + mix * fftconvolve(x, ir)[:len(x)]
def whoosh(d=.7, up=True):
    n = int(d * SR); x = rng.standard_normal(n); t = np.linspace(0, 1, n)
    out = np.zeros(n); y = 0.0
    fc = (300 + 7000 * t ** 2) if up else (7000 - 6500 * t ** .5)
    a = 1 - np.exp(-2 * np.pi * fc / SR)
    for i in range(n): y += a[i] * (x[i] - y); out[i] = y
    e = np.sin(np.pi * t) ** 1.5 if up else np.exp(-t * 4)
    return out * e * .9
def impact():
    n = int(1.8 * SR); t = np.arange(n) / SR
    f = 38 + 90 * np.exp(-t * 18); boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6)
    nz = lp(rng.standard_normal(n), 2500) * np.exp(-t * 9) * .5
    return reverb(np.tanh((boom + nz) * 1.4), 2.2, .35) * .9
def riser(d):
    n = int(d * SR); t = np.linspace(0, 1, n)
    nz = rng.standard_normal(n); y = 0; out = np.zeros(n)
    a = 1 - np.exp(-2 * np.pi * (200 + 9000 * t ** 2.5) / SR)
    for i in range(n): y += a[i] * (nz[i] - y); out[i] = y
    tone = np.sin(2 * np.pi * np.cumsum(220 + 660 * t ** 2) / SR) * .25
    return (out + tone) * t ** 2 * .7

PROGS = {
 'am': ([[57, 60, 64], [57, 60, 65], [55, 60, 64], [55, 59, 62]], [45, 41, 48, 43]),
 'fm': ([[56, 60, 65], [56, 61, 65], [56, 60, 63], [55, 58, 63]], [41, 37, 44, 39]),
 'dm': ([[57, 62, 65], [58, 62, 65], [57, 60, 64], [55, 60, 64]], [38, 46, 45, 43]),
}

def music(T, cuts=(), end_at=None, hits=(), prog='am', seed=1, groove_from=0.0):
    global rng; rng = np.random.default_rng(seed)
    N = int(T * SR) + SR * 3
    drums = np.zeros(N); bass = np.zeros(N); pad = np.zeros(N); arp = np.zeros(N); fx = np.zeros(N)
    chords, roots = PROGS[prog]
    K, C, H, HO = kick(), clap(), hat(), hat(True)
    drop_a = (end_at - BEAT) if end_at else None  # silence de batterie avant la carte de fin
    nb = int(np.ceil(T / BEAT)) + 1
    pat = [0, 7, 12, 7, 0, 12, 7, 12] if seed % 2 else [0, 12, 7, 12, 0, 7, 12, 19]
    for b in range(nb):
        tb = b * BEAT; bar = int(tb // BAR); ch = chords[bar % 4]; rt = roots[bar % 4]
        in_drop = drop_a is not None and drop_a <= tb < end_at
        if tb >= groove_from and not in_drop:
            add(drums, K, tb, .95)
            if b % 2 == 1: add(drums, C, tb, .55)
            add(drums, H, tb + BEAT / 2, .35); add(drums, H, tb + BEAT / 4, .12); add(drums, H, tb + 3 * BEAT / 4, .12)
            if b % 4 == 3: add(drums, HO, tb + BEAT / 2, .25)
        # basse en croches, décalée
        for s in (0, .5):
            n = int(BEAT / 2 * SR * .9); f = mtof(rt + (12 if s and b % 2 else 0))
            x = lp(saw(f, n) + .5 * np.sin(2 * np.pi * f / 2 * np.arange(n) / SR), 520) * np.minimum(1, np.arange(n) / 200) * env_exp(n, 4)
            add(bass, x, tb + s * BEAT, .55 if not in_drop else .2)
        # arpège en doubles croches
        for q in range(4):
            m = ch[(b * 4 + q) % 3] + 12 + (12 if pat[(b * 4 + q) % 8] == 19 else 0)
            add(arp, pluck(m), tb + q * BEAT / 4, .16 if q % 2 == 0 else .10)
    # nappe
    for bar in range(int(np.ceil(T / BAR)) + 1):
        ch = chords[bar % 4]; n = int(BAR * SR) + 2400; tt = np.arange(n)
        x = sum(saw(mtof(m) * d, n, ph=rng.random()) for m in ch for d in (0.997, 1.003))
        e = np.minimum(1, tt / (0.25 * SR)) * np.minimum(1, (n - tt) / 2400)
        add(pad, lp(x, 1400) * e * .05, bar * BAR)
    # pompe (sidechain) sur basse/nappe
    t = np.arange(N) / SR; ph = (t % BEAT) / BEAT
    duck = 1 - .65 * np.exp(-ph * 9)
    if drop_a is not None: duck[(t >= drop_a) & (t < end_at)] = 1
    duck[t < groove_from] = 1
    arp = reverb(arp, 1.2, .35); pad = pad
    # bruitages
    for c in cuts: add(fx, whoosh(.6), c - .42, .55)
    if end_at: add(fx, riser(1.6), end_at - 1.6, .6); add(fx, impact(), end_at, 1.0)
    for h in hits: add(fx, impact(), h, .9)
    mixL = drums + bass * duck + (pad * duck) * 1.0 + arp * .9 + fx
    # légère largeur stéréo : arpège/nappe décalés
    d = int(.012 * SR)
    side = np.concatenate([np.zeros(d), (arp * .9 + pad * duck)[:-d]])
    L = mixL; R = drums + bass * duck + side + fx
    st = np.stack([L, R], 1)[:int(T * SR)]
    # fondu de sortie
    f = int(.5 * SR); st[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.5
    st = np.tanh(st * .9)
    return st / (np.abs(st).max() + 1e-9) * .89

def write(path, st):
    from scipy.io import wavfile
    wavfile.write(path, SR, (np.clip(st, -1, 1) * 32767).astype(np.int16))

def read_audio(path, start=0, dur=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(start), '-i', path] + (['-t', str(dur)] if dur else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32).reshape(-1, 2).astype(np.float64)

if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'motion':
        vid, prog, seed, out = sys.argv[2], sys.argv[3], int(sys.argv[4]), sys.argv[5]
        info = json.load(open(vid))
        cuts = info['cuts']; end_at = cuts[-1] if cuts else None
        st = music(info['total'], cuts[:-1], end_at, info.get('hits', []), prog, seed)
        write(out, st)
    elif mode == 'real':
        # real <clip> <clipdur> <intro> <outro> <prog> <seed> <out>
        clip, cd, ti, to, prog, seed, out = sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5]), sys.argv[6], int(sys.argv[7]), sys.argv[8]
        T = ti + cd + to
        m = music(T, (), None, (), prog, seed)
        ca = read_audio(clip, 0, cd)
        n = int(T * SR); mus = np.zeros((n, 2)); mus[:len(m)] = m[:n]
        g = np.ones(n); a, b = int(ti * SR), int((ti + cd) * SR)
        fd = int(.12 * SR)
        g[a:b] = 0; g[a - fd:a] = np.linspace(1, 0, fd); g[b:b + fd] = np.linspace(0, 1, fd)
        out_a = mus * g[:, None] * .55
        # bruitages : whoosh vers le clip, impact sur la carte de fin
        fx = np.zeros(n + SR * 3)
        add(fx, whoosh(.6), ti - .42, .6); add(fx, whoosh(.6), ti + cd - .42, .5); add(fx, impact(), ti + cd, .9)
        out_a += np.stack([fx[:n], fx[:n]], 1) * .55
        crms = np.sqrt((ca ** 2).mean()) + 1e-9
        cl = np.zeros((n, 2)); seg = ca[:b - a]; cl[a:a + len(seg)] = seg
        e = int(.04 * SR); cl[a:a + e] *= np.linspace(0, 1, e)[:, None]; cl[b - e:b] *= np.linspace(1, 0, e)[:, None]
        mrms = np.sqrt((out_a[:a] ** 2).mean()) + 1e-9
        out_a *= (crms / mrms) * 0.9
        res = out_a + cl
        f = int(.5 * SR); res[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.5
        res /= max(1.0, np.abs(res).max() / .95)
        write(out, res)
