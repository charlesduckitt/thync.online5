
import React from 'react';
import { useForm, ValidationError } from '@formspree/react';

const ContactForm: React.FC = () => {
  const [state, handleSubmit] = useForm("xyzngpoa");

  if (state.succeeded) {
    return <p className="text-center text-sm text-green-700">Thanks for your message! I'll get back to you soon.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="email" className="block text-xs font-comfortaa uppercase tracking-wider text-gray-600 mb-2">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          className="w-full px-4 py-3 bg-gray-100 rounded-lg text-xs neumorphic-shadow-inset focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
        />
        <ValidationError
          prefix="Email"
          field="email"
          errors={state.errors}
          className="text-red-500 text-xs mt-1"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-xs font-comfortaa uppercase tracking-wider text-gray-600 mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="w-full px-4 py-3 bg-gray-100 rounded-lg text-xs neumorphic-shadow-inset focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
        />
        <ValidationError
          prefix="Message"
          field="message"
          errors={state.errors}
          className="text-red-500 text-xs mt-1"
        />
      </div>
      <div>
        <button
          type="submit"
          disabled={state.submitting}
          className="w-full py-3 px-6 bg-gray-100 rounded-lg font-comfortaa uppercase text-xs tracking-wider text-gray-700 neumorphic-shadow hover:text-blue-500 hover:shadow-inner disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
        >
          {state.submitting ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
