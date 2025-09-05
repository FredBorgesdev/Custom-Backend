const nodemailer = require('nodemailer')
const configs = require('../config/configs')

class Mailer {
  constructor() {
    
    this.service = configs.EMAIL_SERVICE_ADDRESS
    this.port = configs.EMAIL_SERVICE_PORT
    this.username = configs.EMAIL_SERVICE_USER
    this.password = configs.EMAIL_SERVICE_PASSWORD

    this.transporter = nodemailer.createTransport({
      host: this.service,
      port: this.port,
      secure: true,
      auth: {
        user: this.username,
        pass: this.password,
      },
    })
  }

  async sendEmail(recipient, subject, message, attachments) {
    try {
      return await this.transporter.sendMail({
        from: this.username,
        to: recipient,
        subject: subject,
        text: message,
        attachments: attachments,
      })
    } catch (err) {
      throw err
    }
  }
}

module.exports = new Mailer()
