document.addEventListener("DOMContentLoaded", () => {

  // Clique em "Ver planos"
    document.querySelectorAll(".cta-planos").forEach(btn => {
        btn.addEventListener("click", () => {

      // Google Analytics
        if (typeof gtag === "function") {
            gtag("event", "ver_planos", {
                event_category: "CTA",
                event_label: "Ver Planos"
            });
        }

      // Meta Pixel
        if (typeof fbq === "function") {
            fbq("track", "ViewContent", {
                content_name: "Planos"
                });
            }
        });
    });

  // Clique em "Falar comigo"
    document.querySelectorAll(".cta-contato").forEach(btn => {
        btn.addEventListener("click", () => {

        if (typeof gtag === "function") {
            gtag("event", "falar_comigo", {
                event_category: "CTA",
                event_label: "Contato"
            });
        }

            if (typeof fbq === "function") {
                fbq("track", "Contact");
            }
        });
    });

  // Envio de formulário
    document.querySelectorAll(".cta-submit").forEach(btn => {
        btn.addEventListener("click", () => {

        if (typeof gtag === "function") {
            gtag("event", "enviar_mensagem", {
                event_category: "Formulario",
                event_label: "Contato"
            });
        }

            if (typeof fbq === "function") {
                fbq("track", "Lead");
            }
        });
    });
    
});
