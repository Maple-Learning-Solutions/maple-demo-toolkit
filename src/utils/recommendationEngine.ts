import { UserAnswers, Recommendation } from '@/types/questionnaire';

export const generateRecommendations = (userAnswers: UserAnswers): Recommendation[] => {
  const answers = Object.values(userAnswers);
  const recs: Recommendation[] = [];

  // Logic for Rise 360 - good for entry-level, simple content, urgent timeline
  if (answers[0] === 0 && answers[1] === 0 && answers[2] === 0) {
    recs.push({
      name: "Rise 360",
      icon: "🚀",
      description: "Fast development, responsive design, and scalable e-learning solution",
      detailedDescription: "Rise 360 is Articulate's cloud-based authoring tool that enables rapid development of responsive e-learning courses. It automatically adapts content to any device and screen size, ensuring consistent learning experiences across desktops, tablets, and mobile devices.",
      idealUseCase: "Perfect for organizations needing to quickly deploy training across multiple devices with consistent branding and minimal development time. Ideal for compliance training, onboarding, and knowledge transfer.",
      additionalInsights: "Rise 360 integrates seamlessly with most Learning Management Systems and offers built-in analytics. The collaborative features allow multiple team members to review and provide feedback during development, streamlining the content creation process.",
      pros: [
        "Fast development time",
        "Responsive design for all devices",
        "Scalable across organization",
        "Cloud-based collaboration"
      ],
      cons: [
        "Limited interactivity options",
        "Less customization flexibility"
      ],
      isPrimary: true
    });
  }

  // Logic for Articulate Storyline - high interactivity, complex content
  if (answers[3] >= 2 || answers[1] >= 2) {
    recs.push({
      name: "Articulate Storyline",
      icon: "🎯",
      description: "Highly customizable authoring tool with advanced interactions and simulations",
      detailedDescription: "Articulate Storyline is a powerful desktop authoring tool that provides complete creative control over e-learning design. It enables the creation of sophisticated interactions, realistic simulations, and complex branching scenarios that adapt based on learner choices.",
      idealUseCase: "Best suited for complex technical training, software simulations, scenario-based learning, and situations requiring extensive customization. Ideal when learner engagement through advanced interactions is crucial.",
      additionalInsights: "Storyline's strength lies in its ability to create custom interactions using triggers, variables, and states. It supports xAPI (Tin Can API) for advanced tracking and can integrate with virtual reality experiences for immersive learning.",
      pros: [
        "Highly customizable interface",
        "Advanced branching scenarios",
        "Rich simulations and assessments",
        "Professional-grade output"
      ],
      cons: [
        "Steep learning curve",
        "Time-intensive development",
        "Higher cost investment"
      ],
      isPrimary: recs.length === 0
    });
  }

  // Logic for In-Person Workshop - managers/leaders, high interactivity
  if (answers[0] === 2 || answers[3] >= 2) {
    recs.push({
      name: "In-Person Workshop",
      icon: "👥",
      description: "Face-to-face training with high engagement and hands-on practice",
      detailedDescription: "In-person workshops provide the highest level of human interaction and engagement through facilitated group learning experiences. They combine presentations, group discussions, hands-on activities, and peer learning in a collaborative environment.",
      idealUseCase: "Excellent for leadership development, soft skills training, team building, complex problem-solving, and situations requiring extensive group interaction and relationship building.",
      additionalInsights: "The immediate feedback loop and ability to read body language makes in-person workshops particularly effective for behavioral change and skill development. They're also ideal for creating organizational culture alignment and building cross-functional relationships.",
      pros: [
        "High engagement and interaction",
        "Hands-on practice opportunities",
        "Building relationships and networking",
        "Immediate feedback and support"
      ],
      cons: [
        "Higher cost per participant",
        "Complex logistics coordination",
        "Limited scalability"
      ],
      isPrimary: recs.length === 0
    });
  }

  // Logic for Virtual Instructor-Led Training - mixed audience, medium scale
  if (answers[0] === 3 || answers[4] >= 1) {
    recs.push({
      name: "Virtual Instructor-Led Training",
      icon: "💻",
      description: "Real-time online training with instructor guidance and collaboration",
      detailedDescription: "Virtual Instructor-Led Training (VILT) combines the benefits of instructor guidance with the convenience of online delivery. It features live sessions with real-time interaction, breakout rooms, polls, and collaborative activities.",
      idealUseCase: "Perfect for geographically distributed teams, time-sensitive training that requires instructor expertise, and situations where travel costs are prohibitive but human interaction is essential.",
      additionalInsights: "Modern VILT platforms offer advanced features like AI-powered engagement analytics, automatic recording for later review, and integration with learning management systems. The format works particularly well for mixed learning approaches combining live sessions with self-paced modules.",
      pros: [
        "Real-time interaction with instructor",
        "Collaborative learning environment",
        "No travel costs required",
        "Flexible scheduling options"
      ],
      cons: [
        "Scheduling coordination challenges",
        "Requires technical skills",
        "Technology dependence"
      ],
      isPrimary: recs.length === 0
    });
  }

  // Logic for Instructional Video - simple content, low interactivity
  if (answers[1] === 0 && answers[3] === 0) {
    recs.push({
      name: "Instructional Video",
      icon: "🎬",
      description: "Engaging video content perfect for demonstrations and visual learning",
      detailedDescription: "Instructional videos leverage visual storytelling and demonstrations to convey information effectively. They can include animations, screen recordings, expert interviews, and step-by-step procedures that learners can pause, rewind, and review at their own pace.",
      idealUseCase: "Ideal for product demonstrations, software tutorials, safety procedures, and any content that benefits from visual explanation. Perfect for just-in-time learning and reference materials.",
      additionalInsights: "Modern video platforms offer interactive elements like embedded quizzes, clickable hotspots, and chapter navigation. Videos can be optimized for different devices and bandwidths, and analytics provide insights into viewer engagement and completion rates.",
      pros: [
        "Highly engaging visual format",
        "Reusable across multiple sessions",
        "Perfect for demonstrations",
        "Easy to distribute and access"
      ],
      cons: [
        "Low interaction capability",
        "Expensive to revise or update"
      ],
      isPrimary: recs.length === 0
    });
  }

  // Default recommendation if no specific matches
  if (recs.length === 0) {
    recs.push({
      name: "Rise 360",
      icon: "🚀",
      description: "Fast development, responsive design, and scalable e-learning solution",
      detailedDescription: "Rise 360 is Articulate's cloud-based authoring tool that enables rapid development of responsive e-learning courses. It automatically adapts content to any device and screen size, ensuring consistent learning experiences across desktops, tablets, and mobile devices.",
      idealUseCase: "Perfect for organizations needing to quickly deploy training across multiple devices with consistent branding and minimal development time. Ideal for compliance training, onboarding, and knowledge transfer.",
      additionalInsights: "Rise 360 integrates seamlessly with most Learning Management Systems and offers built-in analytics. The collaborative features allow multiple team members to review and provide feedback during development, streamlining the content creation process.",
      pros: [
        "Fast development time",
        "Responsive design for all devices",
        "Scalable across organization",
        "Cloud-based collaboration"
      ],
      cons: [
        "Limited interactivity options",
        "Less customization flexibility"
      ],
      isPrimary: true
    });
  }

  return recs;
};