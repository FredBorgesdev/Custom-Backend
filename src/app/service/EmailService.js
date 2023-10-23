const nodemailer = require("nodemailer");

class EmailService {
  constructor() {
    // SMTP data variables
    this.service = "email-ssl.com.br";
    this.port = 465;
    this.username = "seuiotew@iotew.com.br";
    this.password = "Iotew@2021";

    // SMTP transporter object
    this.transporter = nodemailer.createTransport({
      host: this.service, // Changed from 'service' to 'host'
      port: this.port,
      secure: true, // Added 'secure' option
      auth: {
        user: this.username,
        pass: this.password,
      },
    });
  }

  async sendEmail(recipient, subject, message, attachments) {
    try {
      await this.transporter.sendMail({
        from: this.username,
        to: recipient,
        subject: subject,
        text: message,
        attachments: attachments,
      });
    } catch (err) {
      throw err;
    }
  }
}

module.exports = new EmailService();