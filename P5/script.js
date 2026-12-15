(function () {
    const TOTAL_SLIDES = 3;
    let grumpyCount = 0;

    const grumpyResponses = [
        {
            sticker: "🥲",
            text: "Yakin masih ngambek? Aku udah nunduk paling dalam nih...",
            btnText: "Masih Dikit 😒"
        },
        {
            sticker: "😭",
            text: "Jangan lama-lama dong, nanti kupon traktir jajannya keburu kangen kamu...",
            btnText: "Bentar Lagi 🤔"
        },
        {
            sticker: "🐶",
            text: "Plisss maafin ya, Sayang? Janji deh nggak bikin kesel lagi!",
            btnText: "Hampir Luluh 🙈"
        },
        {
            sticker: "🥹",
            text: "Tombol 'Iya, Aku Maafin' udah makin gede tuh, tinggal diklik aja!",
            btnText: "Oke Deh... 😆"
        }
    ];

    function showSlide(slideNumber) {
        const num = parseInt(slideNumber, 10);
        if (isNaN(num) || num < 1 || num > TOTAL_SLIDES) return;

        const allSlides = document.querySelectorAll('.slide');
        for (let i = 0; i < allSlides.length; i++) {
            allSlides[i].classList.remove('active');
        }

        const targetSlide = document.getElementById('slide-' + num);
        if (targetSlide) {
            targetSlide.classList.add('active');
        }

        const progressBar = document.getElementById('progress-bar');
        const slideCounter = document.getElementById('slide-counter');
        if (progressBar) {
            progressBar.style.width = ((num / TOTAL_SLIDES) * 100) + '%';
        }
        if (slideCounter) {
            slideCounter.textContent = num + ' / ' + TOTAL_SLIDES;
        }
    }

    function openEnvelope() {
        const envelopeScreen = document.getElementById('envelope-screen');
        const letterScreen = document.getElementById('letter-screen');
        if (envelopeScreen) envelopeScreen.classList.add('hidden');
        if (letterScreen) letterScreen.classList.remove('hidden');
        showSlide(1);
    }

    function handleGrumpy() {
        const stickerEl = document.getElementById('plead-sticker');
        const textEl = document.getElementById('plead-text');
        const btnGrumpy = document.getElementById('btn-grumpy');
        const btnForgive = document.getElementById('btn-forgive');

        const current = grumpyResponses[grumpyCount % grumpyResponses.length];
        if (stickerEl) stickerEl.textContent = current.sticker;
        if (textEl) textEl.textContent = current.text;
        if (btnGrumpy) btnGrumpy.textContent = current.btnText;

        grumpyCount++;

        if (btnForgive) {
            const extraPadY = Math.min(12 + grumpyCount * 3, 22);
            const extraPadX = Math.min(22 + grumpyCount * 6, 42);
            const extraFont = Math.min(0.9 + grumpyCount * 0.08, 1.22);
            btnForgive.style.padding = extraPadY + 'px ' + extraPadX + 'px';
            btnForgive.style.fontSize = extraFont + 'rem';
        }
    }

    function handleForgive() {
        showSlide(3);
        for (let i = 0; i < 30; i++) {
            setTimeout(spawnFloatingEmoji, i * 90);
        }
    }

    function handleReset() {
        grumpyCount = 0;
        const stickerEl = document.getElementById('plead-sticker');
        const textEl = document.getElementById('plead-text');
        const btnGrumpy = document.getElementById('btn-grumpy');
        const btnForgive = document.getElementById('btn-forgive');

        if (stickerEl) stickerEl.textContent = '🥺';
        if (textEl) textEl.textContent = 'Sepi banget kalau kita lagi renggang gini. Janji ke depannya bakal lebih peka. Maafin aku ya?';
        if (btnGrumpy) btnGrumpy.textContent = 'Masih Ngambek 😤';
        if (btnForgive) {
            btnForgive.style.padding = '12px 22px';
            btnForgive.style.fontSize = '0.9rem';
        }
        showSlide(1);
    }

    function spawnFloatingEmoji() {
        const floatingBg = document.getElementById('floating-bg');
        if (!floatingBg) return;

        const item = document.createElement('div');
        const emojis = ['💖', '🧸', '🌸', '✨', '🍓'];
        item.className = 'bg-item';
        item.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        item.style.left = Math.random() * 100 + 'vw';
        item.style.fontSize = (Math.random() * 14 + 14) + 'px';

        const duration = Math.random() * 3 + 3.5;
        item.style.animationDuration = duration + 's';

        floatingBg.appendChild(item);

        setTimeout(function () {
            if (item && item.parentNode) {
                item.parentNode.removeChild(item);
            }
        }, duration * 1000);
    }

    // Event Delegation Global: menjamin klik selalu terdeteksi di semua kondisi
    document.addEventListener('click', function (event) {
        const envelopeTrigger = event.target.closest('#open-envelope-btn');
        if (envelopeTrigger) {
            openEnvelope();
            return;
        }

        const nextBtn = event.target.closest('.js-next-btn');
        if (nextBtn) {
            const targetSlide = nextBtn.getAttribute('data-target');
            showSlide(targetSlide);
            return;
        }

        const forgiveBtn = event.target.closest('#btn-forgive');
        if (forgiveBtn) {
            handleForgive();
            return;
        }

        const grumpyBtn = event.target.closest('#btn-grumpy');
        if (grumpyBtn) {
            handleGrumpy();
            return;
        }

        const resetBtn = event.target.closest('#btn-reset');
        if (resetBtn) {
            handleReset();
            return;
        }
    });

    setInterval(spawnFloatingEmoji, 700);
})();