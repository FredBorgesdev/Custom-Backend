const nodemailer = require("nodemailer");

class EmailService {
    
    constructor(){
        
        // SMTP data variables
        this.service = "http://email-ssl.com.br/";
        this.port = 465;
        this.username = "seuiotew@iotew.com.br";
        this.password = "Iotew@2021";
        
        // SMTP transporter object
        this.transporter = nodemailer.createTransport({
          service: this.service,
          port: this.port,
          auth: {
            user: this.username,
            pass: this.password
          },
          secure: true
        });
    }

    async sendEmail(recipient, subject, message, attachments){
        try {
            this.transporter.sendMail(
                {
                    from: this.username,
                    to: recipient,
                    subject: subject,
                    text: message,
                    attachments: attachments,
                },
                (error, info) => {
                    if (error) {
                        throw new Error(error);
                    } else {
                        console.warn("Email Service - Email enviado: " + info.response);
                    }
                }
            );
        } catch(err) {
            throw err;
        }
    }
}

module.exports = new EmailService();