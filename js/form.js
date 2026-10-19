/* ============================================
   FORM — Contact Form Validation (Bilingual)
   ============================================ */

class FormValidator {
  constructor(formId) {
    this.form = document.getElementById(formId);
    this.submitBtn = this.form?.querySelector('button[type="submit"]');
    this.successMessage = document.getElementById('form-success');

    this.init();
  }

  getRules() {
    const isEn = document.documentElement.getAttribute('lang') === 'en';
    return {
      name: {
        required: true,
        minLength: 2,
        maxLength: 100,
        messages: {
          required: isEn ? 'Name is required.' : 'El nombre es obligatorio.',
          minLength: isEn ? 'Name must have at least 2 characters.' : 'El nombre debe tener al menos 2 caracteres.',
          maxLength: isEn ? 'Name cannot exceed 100 characters.' : 'El nombre no puede exceder 100 caracteres.',
        },
      },
      email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        messages: {
          required: isEn ? 'Email address is required.' : 'El correo electrónico es obligatorio.',
          pattern: isEn ? 'Please enter a valid email address.' : 'Por favor ingresa un correo válido.',
        },
      },
      subject: {
        required: true,
        minLength: 3,
        messages: {
          required: isEn ? 'Subject is required.' : 'El asunto es obligatorio.',
          minLength: isEn ? 'Subject must have at least 3 characters.' : 'El asunto debe tener al menos 3 caracteres.',
        },
      },
      message: {
        required: true,
        minLength: 10,
        maxLength: 2000,
        messages: {
          required: isEn ? 'Message is required.' : 'El mensaje es obligatorio.',
          minLength: isEn ? 'Message must have at least 10 characters.' : 'El mensaje debe tener al menos 10 caracteres.',
          maxLength: isEn ? 'Message cannot exceed 2000 characters.' : 'El mensaje no puede exceder 2000 caracteres.',
        },
      },
    };
  }

  init() {
    if (!this.form) return;

    const fieldNames = ['name', 'email', 'subject', 'message'];

    /* Real-time validation on blur */
    fieldNames.forEach(fieldName => {
      const input = this.form.querySelector(`[name="${fieldName}"]`);
      if (input) {
        input.addEventListener('blur', () => this.validateField(fieldName));
        input.addEventListener('input', () => {
          /* Clear error while typing */
          const group = input.closest('.form-group');
          if (group?.classList.contains('form-group--error')) {
            this.validateField(fieldName);
          }
        });
      }
    });

    /* Form submission */
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });

    /* Revalidate and update submit button on language change */
    document.addEventListener('languagechange', () => {
      const isEn = document.documentElement.getAttribute('lang') === 'en';
      if (this.submitBtn && !this.submitBtn.disabled) {
        this.submitBtn.innerHTML = isEn ? '🚀 Send Message' : '🚀 Enviar Mensaje';
      }

      /* Re-evaluate any active error message in the new language */
      fieldNames.forEach(fieldName => {
        const input = this.form.querySelector(`[name="${fieldName}"]`);
        const group = input?.closest('.form-group');
        if (group?.classList.contains('form-group--error')) {
          this.validateField(fieldName);
        }
      });
    });
  }

  validateField(fieldName) {
    const rules = this.getRules();
    const rule = rules[fieldName];
    const input = this.form.querySelector(`[name="${fieldName}"]`);
    const group = input?.closest('.form-group');
    const errorEl = group?.querySelector('.form-error');

    if (!input || !group || !rule) return true;

    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';

    /* Required check */
    if (rule.required && !value) {
      isValid = false;
      errorMessage = rule.messages.required;
    }
    /* Min length check */
    else if (rule.minLength && value.length < rule.minLength && value.length > 0) {
      isValid = false;
      errorMessage = rule.messages.minLength;
    }
    /* Max length check */
    else if (rule.maxLength && value.length > rule.maxLength) {
      isValid = false;
      errorMessage = rule.messages.maxLength;
    }
    /* Pattern check */
    else if (rule.pattern && value && !rule.pattern.test(value)) {
      isValid = false;
      errorMessage = rule.messages.pattern;
    }

    /* Update UI */
    if (isValid) {
      group.classList.remove('form-group--error');
      group.classList.add('form-group--success');
      if (errorEl) errorEl.textContent = '';
    } else {
      group.classList.remove('form-group--success');
      group.classList.add('form-group--error');
      if (errorEl) errorEl.textContent = errorMessage;
    }

    return isValid;
  }

  validateAll() {
    let allValid = true;
    ['name', 'email', 'subject', 'message'].forEach(fieldName => {
      const isValid = this.validateField(fieldName);
      if (!isValid) allValid = false;
    });

    return allValid;
  }

  handleSubmit() {
    if (!this.validateAll()) {
      /* Focus first error */
      const firstError = this.form.querySelector('.form-group--error input, .form-group--error textarea');
      firstError?.focus();
      return;
    }

    const isEn = document.documentElement.getAttribute('lang') === 'en';

    /* Simulate form submission */
    this.submitBtn.disabled = true;
    this.submitBtn.innerHTML = `<span class="btn-spinner"></span> ${isEn ? 'Sending...' : 'Enviando...'}`;

    setTimeout(() => {
      /* Show success message */
      this.form.style.display = 'none';
      if (this.successMessage) {
        this.successMessage.classList.add('visible');
      }

      /* Reset after a delay */
      setTimeout(() => {
        const currentIsEn = document.documentElement.getAttribute('lang') === 'en';
        this.form.reset();
        this.form.style.display = '';
        this.submitBtn.disabled = false;
        this.submitBtn.innerHTML = currentIsEn ? '🚀 Send Message' : '🚀 Enviar Mensaje';
        this.successMessage?.classList.remove('visible');

        /* Clear all validation states */
        this.form.querySelectorAll('.form-group').forEach(group => {
          group.classList.remove('form-group--error', 'form-group--success');
        });
      }, 4000);
    }, 1500);
  }
}

window.FormValidator = FormValidator;
