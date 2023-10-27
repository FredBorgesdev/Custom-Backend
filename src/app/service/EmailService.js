const nodemailer = require("nodemailer");
const configs = require("../../config/configs");

class EmailService {
  constructor() {
    // SMTP data variables
    this.service = configs.EMAIL_SERVICE_ADDRESS;
    this.port = configs.EMAIL_SERVICE_PORT;
    this.username = configs.EMAIL_SERVICE_USER;
    this.password = configs.EMAIL_SERVICE_PASSWORD;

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