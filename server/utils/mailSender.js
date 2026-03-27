const nodemailer = require("nodemailer");

const mailSender = async (email, title, body) => {
    console.log("[mailSender] init", { host: process.env.MAIL_HOST, user: process.env.MAIL_USER })

    const transporter = nodemailer.createTransport({
        host: process.env.MAIL_HOST,
        port: process.env.MAIL_PORT ? Number(process.env.MAIL_PORT) : 587,
        secure: process.env.MAIL_SECURE === "true", // true for 465, false for other ports
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS,
        },
    })

    const fromAddress = process.env.MAIL_FROM || process.env.MAIL_USER

    try {
        const info = await transporter.sendMail({
            from: fromAddress,
            to: email,
            subject: title,
            html: body,
        })
        console.log("[mailSender] email sent", info)
        return info
    } catch (error) {
        console.error("[mailSender] sendMail failed", error)
        throw error
    }
}


module.exports = mailSender;