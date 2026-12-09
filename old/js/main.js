document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-list a');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileBtn.classList.toggle('active'); // Add animation capability if needed
        });
    }

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // Sticky Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Plan Selection Logic
    const planButtons = document.querySelectorAll('.select-plan-btn');
    const registrationForm = document.getElementById('registration-form');
    const selectedPlanInput = document.getElementById('selectedPlan');

    planButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const plan = btn.getAttribute('data-plan');
            selectedPlanInput.value = plan;

            // Show form
            registrationForm.classList.remove('hidden');

            // Scroll to form
            registrationForm.scrollIntoView({ behavior: 'smooth', block: 'start' });

            // Highlight selected plan visually (optional)
            planButtons.forEach(b => {
                const card = b.closest('.plan-card');
                card.style.borderColor = 'var(--border-color)';
                card.style.transform = 'scale(1)';
            });
            const card = btn.closest('.plan-card');
            card.style.borderColor = 'var(--primary-color)';
        });
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current
            item.classList.toggle('active');
        });
    });

    // Form Submission
    const form = document.getElementById('subscribeForm');
    let isSubmitting = false; // منع الإرسال المزدوج
    
    // التأكد من عدم إضافة event listener أكثر من مرة
    if (form && !form.hasAttribute('data-listener-added')) {
        form.setAttribute('data-listener-added', 'true');
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // منع الإرسال المزدوج
            if (isSubmitting) {
                console.log('الإرسال قيد التنفيذ بالفعل...');
                return;
            }
            
            console.log('بدء معالجة النموذج...');

            // Basic Validation Check
            const inputs = form.querySelectorAll('input[required]');
            let isValid = true;
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = 'var(--border-color)';
                }
            });

            if (isValid) {
                isSubmitting = true; // تعيين flag للإرسال
                // Get form data
                const formData = new FormData(form);
                const fullname = formData.get('fullname');
                const phone = formData.get('phone');
                const address = formData.get('address');
                const notes = formData.get('notes') || 'لا توجد ملاحظات';
                const selectedPlan = formData.get('selectedPlan');
                
                // Plan names mapping
                const planNames = {
                    'lite': 'فايبر لايت',
                    'plus': 'فايبر بلس',
                    'max': 'فايبر ماكس'
                };
                
                const planName = planNames[selectedPlan] || selectedPlan;

                // Prepare message for Telegram
                const message = `🎯 طلب اشتراك جديد\n\n` +
                    `👤 الاسم: ${fullname}\n` +
                    `📱 الهاتف: ${phone}\n` +
                    `📍 العنوان: ${address}\n` +
                    `📦 الخطة المختارة: ${planName}\n` +
                    `📝 الملاحظات: ${notes}`;

                // Telegram Bot API
                // ملاحظة مهمة: لإرسال رسالة إلى مستخدم، يجب:
                // 1. أن يكون المستخدم قد بدأ محادثة مع البوت أولاً (أرسل /start للبوت)
                // 2. أو استخدام chat_id الرقمي بدلاً من username
                // للحصول على chat_id: ابحث عن @userinfobot في Telegram وأرسل /start
                const botToken = '8279371838:AAG8ALn5rqh1rMn_hYULTUfaMfvQWEetyIY';
                // قائمة chat_id للأشخاص الذين سيستقبلون الرسالة (مع إزالة التكرار)
                const chatIds = [...new Set(['1757355788', '5166806057'])]; // Set يزيل التكرار تلقائياً
                console.log('قائمة chatIds للإرسال:', chatIds);
                const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerText;
                submitBtn.innerText = 'جاري الإرسال...';
                submitBtn.disabled = true;

                // تتبع chatIds التي تم إرسالها لتجنب التكرار
                const sentChatIds = new Set();

                // دالة لإرسال رسالة إلى chat_id معين
                const sendToTelegram = (chatId) => {
                    // التحقق من عدم إرسال الرسالة لنفس chatId مرتين
                    if (sentChatIds.has(chatId)) {
                        console.warn(`تم تخطي ${chatId} - تم إرسال الرسالة بالفعل`);
                        return Promise.resolve({ ok: true, skipped: true, chatId });
                    }
                    
                    sentChatIds.add(chatId);
                    console.log(`جارٍ إرسال الرسالة إلى ${chatId}...`);
                    
                    const params = new URLSearchParams();
                    params.append('chat_id', chatId);
                    params.append('text', message);
                    params.append('parse_mode', 'HTML');

                    return fetch(telegramUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: params.toString()
                    })
                    .then(response => {
                        console.log(`Telegram Response Status for ${chatId}:`, response.status);
                        return response.json();
                    })
                    .then(data => {
                        console.log(`Telegram API Response for ${chatId}:`, data);
                        if (!data.ok) {
                            console.error(`Telegram API Error for ${chatId}:`, data);
                        }
                        return { ...data, chatId };
                    })
                    .catch(error => {
                        console.error(`Error sending to ${chatId}:`, error);
                        sentChatIds.delete(chatId); // إزالة من Set في حالة الخطأ للسماح بإعادة المحاولة
                        return { ok: false, error, chatId };
                    });
                };

                // إرسال الرسالة إلى جميع chat_ids (مرة واحدة لكل chatId)
                console.log(`بدء إرسال الرسائل إلى ${chatIds.length} مستلمين...`);
                Promise.all(chatIds.map(chatId => sendToTelegram(chatId)))
                .then(results => {
                    // التحقق من نجاح إرسال واحدة على الأقل
                    const successCount = results.filter(r => r.ok).length;
                    const totalCount = results.length;

                    if (successCount > 0) {
                        if (successCount === totalCount) {
                            alert('تم استلام طلبك بنجاح! سيتواصل معك فريقنا قريباً.');
                        } else {
                            alert(`تم إرسال طلبك إلى ${successCount} من ${totalCount} مستلمين.`);
                        }
                        form.reset();
                        registrationForm.classList.add('hidden');
                    } else {
                        // جميع المحاولات فشلت
                        const firstError = results.find(r => !r.ok);
                        let errorMsg = 'حدث خطأ في الإرسال إلى Telegram.\n\n';
                        if (firstError && firstError.description) {
                            errorMsg += 'الخطأ: ' + firstError.description + '\n\n';
                            console.error('Error Description:', firstError.description);
                            
                            // إذا كان الخطأ متعلق بـ chat_id
                            if (firstError.description.includes('chat not found')) {
                                errorMsg += '⚠️ المشكلة: لم يتم العثور على المحادثة.\n\n';
                                errorMsg += 'الحل:\n';
                                errorMsg += '1. تأكد من أن المستخدمين قد بدأوا محادثة مع البوت أولاً\n';
                                errorMsg += '   (ابحث عن البوت في Telegram وأرسل /start)\n\n';
                                errorMsg += '2. أو استخدم chat_id الرقمي بدلاً من username:\n';
                                errorMsg += '   - ابحث عن @userinfobot في Telegram\n';
                                errorMsg += '   - أرسل /start للحصول على chat_id الرقمي\n\n';
                            } else if (firstError.description.includes('chat_id') || 
                                      firstError.description.includes('Bad Request')) {
                                errorMsg += 'ملاحظة: قد تحتاج إلى استخدام chat_id الرقمي بدلاً من username.\n';
                                errorMsg += 'للحصول على chat_id: ابحث عن @userinfobot في Telegram.\n\n';
                            }
                        }
                        errorMsg += 'يرجى التحقق من إعدادات البوت والمحاولة مرة أخرى.';
                        alert(errorMsg);
                    }
                })
                .catch(error => {
                    console.error('Error sending to Telegram:', error);
                    alert('حدث خطأ في الاتصال. يرجى التحقق من الاتصال بالإنترنت والمحاولة مرة أخرى.');
                })
                .finally(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                    isSubmitting = false; // إعادة تعيين flag للسماح بإرسال جديد

                    // Reset selection visual
                    planButtons.forEach(b => {
                        const card = b.closest('.plan-card');
                        card.style.borderColor = 'var(--border-color)';
                    });
                });
            }
        }); // end of addEventListener
    } // end of if (form)

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation classes to elements you want to animate on scroll
    // For simplicity, we'll just let CSS handle hover states mostly, 
    // but here is where you'd attach the observer if we added .fade-up classes.
});
