import React, { useState } from 'react';
import { useModalStore } from '../../app/stores/useModalStore';

const inputClass = (hasError) =>
  [
    'w-full rounded-lg border px-3 py-2.5 text-base outline-none sm:text-sm',
    'focus:border-brand',
    hasError ? 'border-red-600' : 'border-[#ccc]',
  ].join(' ');

function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const closeModal = useModalStore((state) => state.closeModal);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    let isValid = true;
    setNameError(false);
    setEmailError(false);

    if (name.trim() === '') {
      setNameError(true);
      isValid = false;
    }
    if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
      setEmailError(true);
      isValid = false;
    }

    if (!isValid) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        throw new Error('Ошибка сервера. Попробуйте позже.');
      }

      setName('');
      setEmail('');
      setMessage('');
      closeModal();
      
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label htmlFor="name" className="mb-1.5 block text-sm text-[#444]">
          Имя
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass(nameError)}
          disabled={isSubmitting}
        />
        <div className={`mt-1 text-xs text-red-600 ${nameError ? 'block' : 'hidden'}`}>
          Введи имя, бака тестировщик
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="mb-1.5 block text-sm text-[#444]">
          Почта
        </label>
        <input
          type="text"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass(emailError)}
          disabled={isSubmitting}
        />
        <div className={`mt-1 text-xs text-red-600 ${emailError ? 'block' : 'hidden'}`}>
          Введи нормальный email, бака тестировщик
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="message" className="mb-1.5 block text-sm text-[#444]">
          Супер Сообщение
        </label>
        <textarea
          id="message"
          name="message"
          rows="3"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass(false)} resize-none`}
          disabled={isSubmitting}
        />
      </div>

      {submitError && (
        <p className="mb-3 text-sm text-red-600">{submitError}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full cursor-pointer rounded-[20px] bg-brand px-5 py-3 text-base text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? 'Отправка...' : 'Отправить'}
      </button>
    </form>
  );
}

export default ContactForm;