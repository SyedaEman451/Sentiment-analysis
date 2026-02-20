export function getReply(intent, sentiment) {
  const map = {
    "Support / Complaint": {
      Angry:   "We sincerely apologize for the distress caused. Your case has been escalated to our senior support team as HIGH PRIORITY and will be resolved within 2 hours. A dedicated agent will contact you shortly.",
      Neutral: "Thank you for reaching out. Our support team has logged your request and will respond with a full resolution within 24 hours. We appreciate your patience.",
      Happy:   "We're glad your experience has been positive! If you ever need support in the future, we're always here for you 24/7.",
    },
    "Sales / Inquiry": {
      Happy:   "Wonderful to hear your enthusiasm! Our sales team will reach out within 1 business hour with a personalized plan tailored to your needs.",
      Neutral: "Thank you for your interest in Limi AI! A specialist will contact you shortly to walk you through our plans and help find the perfect fit.",
      Angry:   "We understand your frustration and want to make this right. A senior account manager will contact you within the hour with a transparent breakdown.",
    },
    "General Feedback": {
      Happy:   "This truly made our team's day! Your kind words have been shared with the entire team. Thank you for being an amazing part of the Limi AI community!",
      Neutral: "Thank you for taking the time to share your thoughts. Every piece of feedback directly shapes how we improve our product.",
      Angry:   "We're sorry your experience didn't meet expectations. Your feedback has been escalated to our product leadership team for immediate review and action.",
    },
    "Toxic / Abuse": {
      Angry:   "We understand you're feeling extremely frustrated, and we genuinely want to help. However, we kindly ask that communication remains respectful so we can assist you effectively. A senior agent will reach out promptly.",
      Neutral: "Thank you for reaching out. We're here to help — please share your concern calmly and we'll do our best to assist you right away.",
      Happy:   "Thank you for your message. Our team is always available if you need any assistance.",
    },
  };
  return map[intent]?.[sentiment] ?? "Thank you for contacting us. Our team will respond shortly.";
}