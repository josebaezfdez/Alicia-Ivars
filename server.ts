import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

let resendInstance: Resend | null = null;
function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!resendInstance) {
    resendInstance = new Resend(apiKey);
  }
  return resendInstance;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for Resend forms
  app.post("/api/send", async (req, res) => {
    const { name, email, phone, type, message, activity, preferredContact, vehicleType, pickupDate, returnDate, ...extra } = req.body;
    console.log("Recibido formulario:", { name, email, phone, type, message, activity, preferredContact, vehicleType, pickupDate, returnDate, extra });

    const resend = getResendClient();
    if (!resend) {
      console.warn("RESEND_API_KEY no configurado en entorno. Simulando envío.");
      return res.json({
        success: true,
        simulated: true,
        message: "Envío simulado (RESEND_API_KEY no detectado)."
      });
    }

    try {
      const subject = `[Alicia Ivars Web] ${type || "Nueva consulta"} - ${name || "Cliente"}`;
      
      const htmlContent = `
        <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; background-color: #f8fafc;">
          <div style="background-color: #d97706; padding: 20px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: bold;">Alicia Ivars - Nueva Solicitud Web</h1>
          </div>
          <div style="padding: 24px; background-color: #ffffff;">
            <h2 style="color: #1e293b; font-size: 16px; border-bottom: 2px solid #f59e0b; padding-bottom: 8px; margin-top: 0;">Detalles del Contacto</h2>
            
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #334155; margin-bottom: 16px;">
              <tr><td style="padding: 8px 0; font-weight: bold; width: 150px; color: #64748b;">Nombre:</td><td style="color: #0f172a; font-weight: 600;">${name || "-"}</td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Email:</td><td><a href="mailto:${email}" style="color: #d97706; text-decoration: none;">${email || "-"}</a></td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Teléfono:</td><td><a href="tel:${phone}" style="color: #d97706; text-decoration: none;">${phone || "-"}</a></td></tr>
              <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Tipo de solicitud:</td><td style="color: #0f172a;">${type || "-"}</td></tr>
              ${activity ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Actividad / Empresa:</td><td>${activity}</td></tr>` : ""}
              ${preferredContact ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Preferencia contacto:</td><td>${preferredContact}</td></tr>` : ""}
              ${vehicleType ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Vehículo alquiler:</td><td>${vehicleType}</td></tr>` : ""}
              ${pickupDate ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Fecha de recogida:</td><td>${pickupDate}</td></tr>` : ""}
              ${returnDate ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Fecha de entrega:</td><td>${returnDate}</td></tr>` : ""}
            </table>

            ${message ? `
              <div style="margin-top: 16px; padding: 14px; background-color: #f1f5f9; border-left: 4px solid #d97706; border-radius: 6px;">
                <strong style="color: #1e293b; display: block; margin-bottom: 6px; font-size: 13px; text-transform: uppercase; tracking: wide;">Mensaje / Observaciones:</strong>
                <p style="margin: 0; color: #334155; white-space: pre-wrap; font-size: 14px; line-height: 1.5;">${message}</p>
              </div>
            ` : ""}
          </div>
          <div style="padding: 14px; text-align: center; font-size: 12px; color: #94a3b8; background-color: #f8fafc; border-top: 1px solid #f1f5f9;">
            Mensaje enviado automáticamente desde la web alivars.com
          </div>
        </div>
      `;

      const textContent = `
Alicia Ivars - Nueva Solicitud Web
------------------------------------
Nombre: ${name || "-"}
Email: ${email || "-"}
Teléfono: ${phone || "-"}
Tipo: ${type || "-"}
${activity ? `Actividad: ${activity}\n` : ""}${preferredContact ? `Contacto Preferido: ${preferredContact}\n` : ""}${vehicleType ? `Vehículo: ${vehicleType}\n` : ""}${pickupDate ? `Fecha Recogida: ${pickupDate}\n` : ""}${returnDate ? `Fecha Entrega: ${returnDate}\n` : ""}${message ? `\nMensaje:\n${message}\n` : ""}
      `;

      const fromAddress = (process.env.RESEND_FROM_EMAIL && process.env.RESEND_FROM_EMAIL.trim()) 
        || "Alicia Ivars Web <notificaciones@web.alivars.com>";
      const toAddress = (process.env.NOTIFICATION_EMAIL && process.env.NOTIFICATION_EMAIL.trim()) 
        || "info@alivars.com";

      const validReplyTo = (typeof email === "string" && email.includes("@") && email.includes(".")) 
        ? email.trim() 
        : undefined;

      console.log(`Enviando notificación por correo a: ${toAddress} (From: ${fromAddress}, ReplyTo: ${validReplyTo || "ninguno"})`);

      const emailPayload: any = {
        from: fromAddress,
        to: [toAddress],
        subject: subject,
        html: htmlContent,
        text: textContent,
      };

      if (validReplyTo) {
        emailPayload.replyTo = validReplyTo;
      }

      const { data, error } = await resend.emails.send(emailPayload);

      if (error) {
        console.error("Resend API error:", JSON.stringify(error, null, 2));
        
        const errStr = JSON.stringify(error).toLowerCase();
        const isDomainOrTestingRestriction = 
          errStr.includes("testing emails") || 
          errStr.includes("verify a domain") || 
          errStr.includes("validation_error") ||
          errStr.includes("not verified");

        if (isDomainOrTestingRestriction) {
          console.warn(
            "--------------------------------------------------------------------------------\n" +
            "📌 NOTA DE CONFIGURACIÓN RESEND:\n" +
            "Resend ha devuelto una restricción de validación/dominio.\n" +
            "Si estás usando 'onboarding@resend.dev', Resend únicamente permite enviar emails al correo con el que creaste tu cuenta de Resend.\n" +
            "Para enviar a 'info@alivars.com':\n" +
            " 1. Verifica el dominio alivars.com en https://resend.com/domains\n" +
            " 2. O bien añade en Secrets la variable NOTIFICATION_EMAIL con tu correo registrado en Resend.\n" +
            "--------------------------------------------------------------------------------"
          );

          // Return success to the client UI so the user gets confirmation while form data is preserved in logs
          return res.json({
            success: true,
            simulated: true,
            warning: "Formulario recibido correctamente. Para entrega directa por Resend, requiere verificar el dominio alivars.com en resend.com.",
            details: error
          });
        }

        return res.status(500).json({ success: false, error: error.message || "Error al enviar el mensaje mediante Resend." });
      }

      return res.json({ success: true, data });
    } catch (error: any) {
      console.error("Error al enviar email mediante Resend:", error);
      return res.status(500).json({ success: false, error: error.message || "Error al procesar el envío." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
