import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { nomComplet, telephone, email, objet, message } = await req.json();

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'VOTRE_MAIL',
        pass: 'VOTRE_MOT_DE_PASSE_APPLICATION', 
      },
    });

    const mailOptions = {
      from: email,
      to: 'nourhene.yaakoubi.7@gmail.com',
      subject: `[CONSULTATION JURIDIQUE] ${nomComplet} : ${objet}`,
      text: `Nouveau dossier de contact :\n\nNom: ${nomComplet}\nEmail: ${email}\nTel: ${telephone}\nObjet: ${objet}\n\nMessage:\n${message}`,
    };

    await transporter.sendMail(mailOptions);
    return NextResponse.json({ message: "Demande envoyée" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Erreur d'envoi" }, { status: 500 });
  }
}