import {
  X,
  MessageCircle,
  Mail,
  User,
  Pencil,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

export default function ContactForm({ onClose }) {
  const contactUrl = process.env.REACT_APP_POST_CONTACT;

  const [messageSend, setMessageSend] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(contactUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json;charset=utf-8",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessageSend(true);

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        alert("Failed to send message");
      }
    } catch (error) {
      console.error("An error occurred:", error);
      alert("Failed to send message");
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/65 p-3 sm:p-5 backdrop-blur-[5px]">

      {/* Modal */}
      <div className="relative w-full max-w-[720px] max-h-[92vh] overflow-y-auto rounded-2xl bg-white px-4 py-6 shadow-[0_25px_60px_rgba(0,0,0,0.2)] sm:px-11 sm:py-[42px]">

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border-none bg-[#f1f5ff] text-[#172033] transition-all duration-200 hover:bg-[#e4ebff] sm:right-5 sm:top-5 sm:h-[42px] sm:w-[42px]"
        >
          <X size={20} className="sm:h-6 sm:w-6" />
        </button>

        {/* Header */}
        <div className="mb-6 flex flex-col items-center gap-4 text-center sm:mb-8 sm:flex-row sm:items-center sm:gap-7 sm:text-left">

          {/* Icon */}
          <div className="flex h-[65px] w-[65px] shrink-0 items-center justify-center rounded-full bg-[#edf3ff] text-[#2563eb] sm:h-[110px] sm:w-[110px]">
            <MessageCircle
              size={34}
              strokeWidth={2}
              className="sm:h-[54px] sm:w-[54px]"
            />
          </div>

          {/* Title */}
          <div>
            <h2 className="mb-2 text-[26px] font-bold text-[#172033] sm:mb-3 sm:text-[38px]">
              Get in Touch
            </h2>

            <p className="text-sm leading-[1.5] text-slate-500 sm:text-base sm:leading-[1.6]">
              Got a question or just want to say hello?
              <br className="hidden sm:block" />
              Send us a message and we’ll get back to you soon.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="mb-5 h-px w-full bg-slate-200 sm:mb-7" />

        {!messageSend ? (
          <>
            {/* Form */}
            <form
              className="flex flex-col gap-3.5 sm:gap-[18px]"
              onSubmit={handleSubmit}
            >

              {/* Email */}
              <div className="group flex h-14 w-full items-center rounded-xl border border-[#d6dce6] bg-white transition-all duration-200 focus-within:border-[#2563eb] focus-within:shadow-[0_0_0_3px_rgba(37,99,235,0.1)] sm:h-16">

                <div className="flex h-full w-14 shrink-0 items-center justify-center text-[#2563eb] sm:w-16">
                  <Mail
                    size={21}
                    className="box-content rounded-[10px] bg-[#edf3ff] p-2 sm:p-[10px]"
                  />
                </div>

                <input
                  type="email"
                  name="email"
                  placeholder="name@domain.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="h-full w-full border-none bg-transparent pr-3 text-[15px] text-[#172033] outline-none placeholder:text-slate-400 sm:pr-4 sm:text-[17px]"
                />
              </div>

              {/* Name */}
              <div className="group flex h-14 w-full items-center rounded-xl border border-[#d6dce6] bg-white transition-all duration-200 focus-within:border-[#2563eb] focus-within:shadow-[0_0_0_3px_rgba(37,99,235,0.1)] sm:h-16">

                <div className="flex h-full w-14 shrink-0 items-center justify-center text-[#2563eb] sm:w-16">
                  <User
                    size={21}
                    className="box-content rounded-[10px] bg-[#edf3ff] p-2 sm:p-[10px]"
                  />
                </div>

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-full w-full border-none bg-transparent pr-3 text-[15px] text-[#172033] outline-none placeholder:text-slate-400 sm:pr-4 sm:text-[17px]"
                />
              </div>

              {/* Message */}
              <div className="flex min-h-[145px] w-full items-start rounded-xl border border-[#d6dce6] bg-white transition-all duration-200 focus-within:border-[#2563eb] focus-within:shadow-[0_0_0_3px_rgba(37,99,235,0.1)] sm:min-h-[190px]">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center text-[#2563eb] sm:h-16 sm:w-16">
                  <Pencil
                    size={21}
                    className="box-content rounded-[10px] bg-[#edf3ff] p-2 sm:p-[10px]"
                  />
                </div>

                <textarea
                  name="message"
                  placeholder="Leave a comment..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="min-h-[120px] w-full resize-y border-none bg-transparent pr-3 pt-4 text-[15px] text-[#172033] outline-none placeholder:text-slate-400 sm:min-h-[150px] sm:pr-4 sm:pt-5 sm:text-[17px]"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="mt-1 flex h-14 w-full items-center justify-center gap-2.5 rounded-xl border-none bg-[#2563eb] text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-px hover:bg-[#1d4ed8] hover:shadow-[0_8px_20px_rgba(37,99,235,0.25)] active:translate-y-0 sm:h-16 sm:gap-3.5 sm:text-[17px]"
              >
                <Send size={21} className="sm:h-6 sm:w-6" />

                <span>Send Message</span>
              </button>
            </form>

            {/* Privacy */}
            <div className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] leading-4 text-slate-400 sm:mt-6 sm:text-sm sm:leading-normal">
              <ShieldCheck
                size={19}
                className="shrink-0 text-[#2563eb] sm:h-[22px] sm:w-[22px]"
              />

              <span>
                We respect your privacy. Your information is safe with us.
              </span>
            </div>
          </>
        ) : (

          /* Success */
          <div className="px-2 pb-3 pt-5 text-center sm:px-5 sm:pb-5 sm:pt-[35px]">

            <div className="mx-auto mb-4 flex h-[75px] w-[75px] items-center justify-center rounded-full bg-[#edf3ff] text-[#2563eb] sm:mb-5 sm:h-[90px] sm:w-[90px]">
              <ShieldCheck
                size={42}
                className="sm:h-[50px] sm:w-[50px]"
              />
            </div>

            <h3 className="mb-2 text-[24px] font-semibold text-[#172033] sm:text-[28px]">
              Message sent!
            </h3>

            <p className="mb-5 text-sm leading-[1.6] text-slate-500 sm:mb-[25px] sm:text-base">
              Thank you for contacting us.
              <br />
              We’ll get back to you soon.
            </p>

            <button
              type="button"
              onClick={() => setMessageSend(false)}
              className="rounded-[9px] border-none bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] sm:px-6 sm:py-[13px]"
            >
              Send another message
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
