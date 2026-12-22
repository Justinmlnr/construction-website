export function quoteUrl(formData: FormData) {
  const subject = encodeURIComponent(
    `Demande de devis — ${formData.get("project")}`,
  );
  const body = encodeURIComponent(
    [
      `Nom : ${formData.get("name")}`,
      `E-mail : ${formData.get("email")}`,
      `Téléphone : ${formData.get("phone") || "Non renseigné"}`,
      `Projet : ${formData.get("project")}`,
      "",
      `Votre projet : ${formData.get("message")}`,
    ].join("\r\n"),
  );

  return `mailto:bonjour@ateliermatiere.fr?subject=${subject}&body=${body}`;
}
