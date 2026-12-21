/**
 * IRON AND STEEL - Enquiry Form Validation & Pre-selection
 * Supports homepage quick product enquiry, customer enquiry form, and product enquiry form.
 */

document.addEventListener('DOMContentLoaded', () => {
  preselectProductFromQuery();
  initEnquiryForms();
});

function preselectProductFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const productParam = params.get('product');
  if (!productParam) return;

  const selectFields = document.querySelectorAll('select[name="product"]');
  selectFields.forEach((select) => {
    const options = Array.from(select.options);
    const match = options.find(
      (opt) => opt.value.toLowerCase() === productParam.toLowerCase() || opt.text.toLowerCase() === productParam.toLowerCase()
    );
    if (match) {
      select.value = match.value;
    }
  });
}

function initEnquiryForms() {
  const forms = document.querySelectorAll('.js-enquiry-form');
  if (!forms.length) return;

  forms.forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      clearCustomErrors(form);

      const isValid = validateFormFields(form);
      form.classList.add('was-validated');

      if (!isValid) {
        const firstInvalid = form.querySelector(':invalid, .is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      showFormSuccess(form);
    });

    // Clear invalid state as user types
    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('input', () => {
        field.classList.remove('is-invalid');
      });
    });
  });
}

function clearCustomErrors(form) {
  form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
}

function validateFormFields(form) {
  let valid = true;

  const nameInput = form.querySelector('[name="name"]');
  const emailInput = form.querySelector('[name="email"]');
  const companyInput = form.querySelector('[name="company"]');
  const productInput = form.querySelector('[name="product"]');
  const quantityInput = form.querySelector('[name="quantity"]');
  const messageInput = form.querySelector('[name="message"]');

  if (nameInput && nameInput.value.trim().length < 2) {
    markInvalid(nameInput);
    valid = false;
  }

  if (emailInput) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      markInvalid(emailInput);
      valid = false;
    }
  }

  if (companyInput && companyInput.hasAttribute('required') && companyInput.value.trim().length < 2) {
    markInvalid(companyInput);
    valid = false;
  }

  if (productInput && productInput.hasAttribute('required') && !productInput.value.trim()) {
    markInvalid(productInput);
    valid = false;
  }

  if (quantityInput && quantityInput.hasAttribute('required') && quantityInput.value.trim().length < 1) {
    markInvalid(quantityInput);
    valid = false;
  }

  if (messageInput && messageInput.hasAttribute('required') && messageInput.value.trim().length < 10) {
    markInvalid(messageInput);
    valid = false;
  }

  if (!form.checkValidity()) {
    valid = false;
  }

  return valid;
}

function markInvalid(input) {
  input.classList.add('is-invalid');
}

function showFormSuccess(form) {
  const feedbackId = form.getAttribute('data-feedback-target');
  const feedbackEl = feedbackId ? document.getElementById(feedbackId) : form.querySelector('.js-form-feedback');

  const nameVal = form.querySelector('[name="name"]')?.value.trim() || 'Valued Customer';
  const productVal = form.querySelector('[name="product"]')?.value.trim();

  if (feedbackEl) {
    const productNote = productVal ? ` regarding <strong>${escapeHtml(productVal)}</strong>` : '';
    feedbackEl.innerHTML = `
      <div class="alert alert-success d-flex align-items-start gap-2 mb-0 mt-3" role="alert">
        <i class="bi bi-check-circle-fill fs-5 mt-1"></i>
        <div>
          <strong>Thank you, ${escapeHtml(nameVal)}.</strong> Your enquiry${productNote} has been validated and recorded. Our sales team will review your requirement shortly.
        </div>
      </div>
    `;
    feedbackEl.classList.remove('d-none');
  }

  form.reset();
  form.classList.remove('was-validated');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
