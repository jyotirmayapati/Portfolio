import { useRef, useState } from "react";
import { Box, Flex, HStack, Spinner, Text, VStack } from "@chakra-ui/react";
import { AnimatePresence, m } from "framer-motion";
import { FiCheck, FiCopy } from "react-icons/fi";
import { CONTACT_EMAIL, SOCIALS } from "../lib/site";
import { MOTION } from "../theme/Theme";
import { Button, Em, Label, MotionBox, Reveal, Section, SectionHeader, VisuallyHidden } from "./ui";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Returns an error message per invalid field
export const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "That email address doesn't look right. Check for typos.";
  if (!message.trim()) errors.message = "Please write a message.";
  else if (message.trim().length < 10) errors.message = "A little more detail, please (at least 10 characters).";
  return errors;
};

const FIELDS = [
  { id: "name", label: "Your name", placeholder: "Ada Lovelace", autoComplete: "name" },
  { id: "email", label: "Email address", type: "email", placeholder: "ada@example.com", autoComplete: "email" },
  { id: "message", label: "Message", placeholder: "Tell me about your project or role…", isTextarea: true },
];

const FormField = ({ id, label, type = "text", placeholder, isTextarea, autoComplete, value, error, onChange, onBlur, inputRef }) => {
  const errorId = `${id}-error`;
  return (
    <Box data-group>
      <Text
        as="label"
        htmlFor={id}
        display="block"
        textStyle="label"
        color={error ? "red.500" : "fg.subtle"}
        _dark={{ color: error ? "red.300" : "fg.subtle" }}
        _groupFocusWithin={{ color: error ? undefined : "accent" }}
        mb={2}
        transition="color 0.3s"
      >
        {label}
      </Text>
      <Box
        as={isTextarea ? "textarea" : "input"}
        ref={inputRef}
        id={id}
        name={id}
        type={isTextarea ? undefined : type}
        rows={isTextarea ? 5 : undefined}
        autoComplete={autoComplete}
        // No red squiggles under names and email addresses
        spellCheck={isTextarea ? undefined : false}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        aria-required="true"
        display="block"
        w="100%"
        bg="transparent"
        border="none"
        borderBottom="1px solid"
        borderColor={error ? "red.500" : "border.input"}
        _dark={{ borderColor: error ? "red.300" : "border.input" }}
        color="fg.default"
        fontSize="16px"
        fontWeight={300}
        py="12px"
        resize="vertical"
        borderRadius={0}
        transition="border-color 0.3s ease"
        _placeholder={{ color: "fg.subtle", opacity: 0.8 }}
        _focus={{ borderColor: "accent", outline: "none" }}
      />
      <AnimatePresence initial={false}>
        {error && (
          <MotionBox
            key="error"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: MOTION.ease }}
            overflow="hidden"
          >
            <Text id={errorId} fontSize="14px" color="red.600" _dark={{ color: "red.300" }} pt={2}>
              {error}
            </Text>
          </MotionBox>
        )}
      </AnimatePresence>
    </Box>
  );
};

// A tick that draws itself in
const DrawnCheck = () => (
  <Box as="svg" viewBox="0 0 52 52" w="52px" h="52px" aria-hidden="true">
    <m.circle
      cx="26"
      cy="26"
      r="25"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.6, ease: MOTION.ease }}
    />
    <m.path
      d="M15 27l7 7 15-16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.4, delay: 0.45, ease: MOTION.ease }}
    />
  </Box>
);

const Sent = ({ name, viaMail, onReset }) => {
  const headingRef = useRef(null);
  return (
    <MotionBox
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: MOTION.ease }}
      onAnimationStart={() => headingRef.current?.focus()}
      color="accent"
      py={4}
    >
      <DrawnCheck />
      <Text as="h3" ref={headingRef} tabIndex={-1} textStyle="h3" color="fg.default" mt={6} mb={3} _focus={{ outline: "none" }}>
        {viaMail ? "Your email app should be open." : `Thanks, ${name.split(" ")[0]}. Message sent.`}
      </Text>
      <Text textStyle="body" maxW="440px" mb={8}>
        {viaMail ? (
          <>
            The message is filled in and ready to send. If nothing opened, write to{" "}
            <Text as="a" href={`mailto:${CONTACT_EMAIL}`} color="accent" textDecoration="underline">
              {CONTACT_EMAIL}
            </Text>
            .
          </>
        ) : (
          "I read every message and usually reply within two days."
        )}
      </Text>
      <Button variant="ghost" onClick={onReset}>
        ← Write another message
      </Button>
    </MotionBox>
  );
};

const ContactForm = () => {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error
  const inputs = useRef({});

  const errors = validate(values);
  const visibleErrors = Object.fromEntries(Object.entries(errors).filter(([field]) => touched[field]));

  const change = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));
  const blur = (field) => () => setTouched((t) => ({ ...t, [field]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    const firstInvalid = FIELDS.find((f) => errors[f.id]);
    if (firstInvalid) {
      inputs.current[firstInvalid.id]?.focus();
      return;
    }

    const formId = import.meta.env.VITE_FORMSPREE_ID;
    if (!formId) {
      // No form backend configured: hand over to the visitor's mail app
      const subject = `Portfolio enquiry from ${values.name}`;
      const body = `${values.message}\n\n— ${values.name} (${values.email})`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setValues({ name: "", email: "", message: "" });
    setTouched({});
    setStatus("idle");
  };

  if (status === "sent" || status === "mailto") {
    return <Sent name={values.name} viaMail={status === "mailto"} onReset={reset} />;
  }

  const sending = status === "sending";

  return (
    <VStack as="form" onSubmit={handleSubmit} noValidate spacing={10} align="stretch" aria-busy={sending}>
      {FIELDS.map((f) => (
        <FormField
          key={f.id}
          {...f}
          value={values[f.id]}
          error={visibleErrors[f.id]}
          onChange={change(f.id)}
          onBlur={blur(f.id)}
          inputRef={(el) => {
            inputs.current[f.id] = el;
          }}
        />
      ))}
      {/* Spam trap: hidden from people, filled in by bots, ignored by Formspree */}
      <Box as="input" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" display="none" aria-hidden="true" />

      <Flex align="center" gap={6} wrap="wrap">
        <Button type="submit" disabled={sending} minW="220px">
          {sending ? (
            <HStack as="span" spacing={3}>
              <Spinner size="xs" thickness="1.5px" speed="0.7s" label="" aria-hidden="true" />
              <span>Sending…</span>
            </HStack>
          ) : (
            "Send message"
          )}
        </Button>
        <Box role="status" aria-live="polite">
          {sending && <VisuallyHidden>Sending your message.</VisuallyHidden>}
        </Box>
      </Flex>

      {status === "error" && (
        <Text role="alert" fontSize="15px" color="red.600" _dark={{ color: "red.300" }}>
          Sorry, the message couldn't be sent. Please try again, or email me at{" "}
          <Text as="a" href={`mailto:${CONTACT_EMAIL}`} textDecoration="underline">
            {CONTACT_EMAIL}
          </Text>
          .
        </Text>
      )}
    </VStack>
  );
};

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is still visible to copy by hand */
    }
  };
  return (
    <Box
      as="button"
      type="button"
      onClick={copy}
      display="inline-flex"
      alignItems="center"
      gap={2}
      minH="44px"
      textStyle="label"
      color={copied ? "accent" : "fg.subtle"}
      bg="transparent"
      border="none"
      cursor="pointer"
      _hover={{ color: "accent" }}
      _active={{ transform: "scale(0.96)" }}
      transition="color 0.25s, transform 0.12s"
    >
      {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      <span>{copied ? "Copied" : "Copy"}</span>
      <VisuallyHidden role="status">{copied ? "Email address copied" : ""}</VisuallyHidden>
    </Box>
  );
};

const Contact = () => (
  <Section id="contact" labelledBy="contact-heading" bg="bg.alt">
    <SectionHeader index="05" label="Contact" id="contact-heading">
      Let's build something <Em>together.</Em>
    </SectionHeader>

    <Flex direction={{ base: "column", lg: "row" }} gap={{ base: 16, lg: 24 }} align="flex-start">
      <Reveal delay={0.12} flex={1} w="100%">
        <ContactForm />
      </Reveal>

      <Reveal delay={0.24} w={{ base: "100%", lg: "300px" }} flexShrink={0}>
        <Box borderTop="1px solid" borderColor="border.default" pt={7} pb={8}>
          <Label as="h3" mb={3}>
            Email
          </Label>
          <Text
            as="a"
            href={`mailto:${CONTACT_EMAIL}`}
            fontSize="15px"
            color="fg.body"
            fontWeight={300}
            _hover={{ color: "accent" }}
            transition="color 0.25s"
            wordBreak="break-all"
          >
            {CONTACT_EMAIL}
          </Text>
          <Box mt={1}>
            <CopyEmail />
          </Box>
        </Box>

        <Box borderTop="1px solid" borderColor="border.default" pt={7}>
          <Label as="h3" mb={3}>
            Elsewhere
          </Label>
          <Box as="ul" m={0} p={0}>
            {SOCIALS.map((s) => (
              <Box as="li" key={s.label} listStyleType="none">
                <Text
                  as="a"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  display="inline-flex"
                  alignItems="center"
                  minH="44px"
                  fontSize="15px"
                  color="fg.subtle"
                  fontWeight={300}
                  _hover={{ color: "accent" }}
                  transition="color 0.25s"
                >
                  {s.label} →
                </Text>
              </Box>
            ))}
          </Box>
        </Box>
      </Reveal>
    </Flex>
  </Section>
);

export default Contact;
