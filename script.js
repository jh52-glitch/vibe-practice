// Formspree 표준 POST 제출 지원
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form[action="https://formspree.io/f/xjybornd"]');
    const submitBtn = document.getElementById('submit-btn');

    if (form && submitBtn) {
        form.addEventListener('submit', () => {
            const btnText = submitBtn.querySelector('.btn-text');
            const btnSpinner = submitBtn.querySelector('.btn-spinner');
            const btnIcon = submitBtn.querySelector('.btn-icon');

            if (btnText) btnText.textContent = '제안서 전송 중...';
            if (btnSpinner) btnSpinner.style.display = 'inline-block';
            if (btnIcon) btnIcon.style.display = 'none';
            submitBtn.style.opacity = '0.8';
        });
    }
});