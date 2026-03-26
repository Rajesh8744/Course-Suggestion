import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async (options) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM || '"CourseCompass" <noreply@coursecompass.com>',
    to: options.email,
    subject: options.subject,
    html: options.html,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${options.email}`);
  } catch (error) {
    console.error('Email send failed:', error);
  }
};

export const sendWelcomeEmail = async (user) => {
  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
      <h2 style="color: #1B4332;">Welcome to CourseCompass, ${user.name}!</h2>
      <p>We're excited to help you find the perfect academic path.</p>
      <p>Please complete your profile to get the best course suggestions tailored to your interests and goals.</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${process.env.FRONTEND_URL}/profile-setup" style="background-color: #1B4332; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">Complete Your Profile</a>
      </div>
      <p style="color: #666; font-size: 14px;">If you have any questions, feel free to reply to this email.</p>
    </div>
  `;

  await sendEmail({
    email: user.email,
    subject: 'Welcome to CourseCompass!',
    html,
  });
};

export const sendSuggestionsReady = async (user, topCourses) => {
  const coursesHtml = topCourses.map(c => `<li><strong>${c.title}</strong> - ${c.institution}</li>`).join('');
  
  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
      <h2 style="color: #1B4332;">Your Suggestions are Ready!</h2>
      <p>Hi ${user.name}, we've analysed your profile and found some great matches for you:</p>
      <ul>
        ${coursesHtml}
      </ul>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${process.env.FRONTEND_URL}/suggestions" style="background-color: #B7892A; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">View All Matches</a>
      </div>
    </div>
  `;

  await sendEmail({
    email: user.email,
    subject: 'Your Course Suggestions are Ready!',
    html,
  });
};

export const sendWeeklyDigest = async (user, courses) => {
  const coursesHtml = courses.map(c => `
    <div style="margin-bottom: 15px; border-bottom: 1px solid #f0f0f0; padding-bottom: 10px;">
      <h4 style="margin: 0; color: #1B4332;">${c.title}</h4>
      <p style="margin: 5px 0; font-size: 14px; color: #666;">${c.institution} | ${c.category}</p>
    </div>
  `).join('');

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
      <h2 style="color: #1B4332;">Weekly Academic Digest</h2>
      <p>Hi ${user.name}, here are some new courses this week that might interest you:</p>
      <div>
        ${coursesHtml}
      </div>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${process.env.FRONTEND_URL}/courses" style="background-color: #1B4332; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">Explore More Courses</a>
      </div>
    </div>
  `;

  await sendEmail({
    email: user.email,
    subject: 'Weekly Academic Digest — New Courses for You',
    html,
  });
};
