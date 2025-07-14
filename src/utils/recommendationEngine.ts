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