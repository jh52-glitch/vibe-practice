document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('partnership-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');
    const btnIcon = submitBtn.querySelector('.btn-icon');
    const statusMessage = document.getElementById('status-message');

    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        // 1. Loading state UI
        submitBtn.disabled = true;
        btnText.textContent = '제안서 전송 중...';
        btnSpinner.style.display = 'inline-block';
        btnIcon.style.display = 'none';
        hideStatus();

        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Success
                showStatus(
                    'success',
                    '✨ <strong>문의가 성공적으로 접수되었습니다!</strong><br/>담당자가 제안 내용을 확인한 후 남겨주신 연락처로 신속히 답변드리겠습니다.'
                );
                form.reset();
                submitBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                const data = await response.json().catch(() => ({}));
                let errorMsg = '전송 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.';
                if (data && data.errors && data.errors.length > 0) {
                    errorMsg = data.errors.map(err => err.message).join(', ');
                }
                showStatus('error', `⚠️ <strong>전송 실패:</strong> ${errorMsg}`);
            }
        } catch (error) {
            console.error('Submission error:', error);
            showStatus('error', '⚠️ 네트워크 오류가 발생했습니다. 인터넷 연결을 확인 후 다시 시도해 주세요.');
        } finally {
            // Restore button state
            submitBtn.disabled = false;
            btnText.textContent = '문의 제안서 보내기';
            btnSpinner.style.display = 'none';
            btnIcon.style.display = 'inline-block';
        }
    });

    function showStatus(type, htmlContent) {
        statusMessage.className = `status-box ${type}`;
        statusMessage.innerHTML = htmlContent;
        statusMessage.style.display = 'block';
    }

    function hideStatus() {
        statusMessage.style.display = 'none';
        statusMessage.className = 'status-box';
        statusMessage.innerHTML = '';
    }
});