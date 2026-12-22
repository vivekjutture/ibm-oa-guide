import { useRef, useState } from "react";
import data from "../data/data.json";
import { useSaved } from "../lib/useSaved.js";
import Icon from "../lib/Icon.jsx";
import MailPopup from "./MailPopup.jsx";

const CHECKS = {
  name: (value) => {
    if (!value) return "Enter your name.";
    if (value.length < 2 || !/\p{L}/u.test(value))
      return "Enter your full name, using letters.";
    return "";
  },
  message: (value) => (value ? "" : "Write your question."),
};
const FIELDS = Object.keys(CHECKS);
const check = (field, values) => CHECKS[field](values[field].trim());

export default function ContactForm() {
  const labels = data.connect.form;
  const form = useRef(null);

  const [values, setValues] = useSaved(
    "ibm-oa-message",
    { name: "", message: "" },
    sessionStorage,
  );
  const [errors, setErrors] = useState({});
  const [choosing, setChoosing] = useState(false);

  function change(e) {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) setErrors({ ...errors, [name]: check(name, next) });
    if (name === "message") grow(e.target);
  }

  function grow(box) {
    if (window.CSS?.supports?.("field-sizing", "content")) return;
    box.style.height = "auto";
    box.style.height = `${box.scrollHeight + 4}px`;
  }

  function send(e) {
    e.preventDefault();
    const found = Object.fromEntries(
      FIELDS.map((field) => [field, check(field, values)]),
    );
    setErrors(found);
    const firstWrong = FIELDS.find((field) => found[field]);
    if (firstWrong) form.current.elements[firstWrong].focus();
    else setChoosing(true);
  }

  const props = (name) => ({
    id: `form-${name}`,
    name,
    value: values[name],
    onChange: change,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `error-${name}` : undefined,
  });

  const error = (name) =>
    errors[name] && (
      <p
        className="flex items-center gap-1.5 text-[0.95rem] font-semibold text-bad"
        id={`error-${name}`}
      >
        <Icon name="alert" className="size-5 shrink-0" />
        {errors[name]}
      </p>
    );

  return (
    <>
      <form
        ref={form}
        className="flex h-full flex-col gap-5"
        onSubmit={send}
        noValidate
      >
        <div className="grid gap-1.5">
          <label htmlFor="form-name" className="font-bold">
            {labels.name}
          </label>
          <input {...props("name")} autoComplete="name" className="input" />
          {error("name")}
        </div>

        <div className="grid gap-1.5 lg:flex-1 lg:grid-rows-[auto_1fr_auto]">
          <label htmlFor="form-message" className="font-bold">
            {labels.message}
          </label>
          <textarea
            {...props("message")}
            rows="4"
            className="input field-sizing-content max-h-[min(20rem,45dvh)] min-h-34 resize-none overflow-y-auto overscroll-contain [scrollbar-color:var(--field)_transparent] [scrollbar-width:thin]"
          />
          {error("message")}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button className="btn">
            <Icon name="send" />
            {labels.button}
          </button>
          <p className="min-w-[min(15rem,100%)] flex-1 text-[0.95rem]">
            Choose your email app next. Nothing is sent until you press Send
            there.
          </p>
        </div>
      </form>

      {choosing && (
        <MailPopup
          subject={`${labels.subject} ${values.name.trim()}`}
          message={`${values.message.trim()}\n\n--------------\n${values.name.trim()}`}
          onClose={() => setChoosing(false)}
        />
      )}
    </>
  );
}
