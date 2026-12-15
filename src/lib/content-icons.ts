import {
  AppWindow, Award, BookOpen, Bot, Brain, Bug, Code, Code2, Cpu, Figma, FileText,
  Github, GraduationCap, Layers3, Lightbulb, MessageSquare, MousePointer, Network,
  Route, Search, Server, Shield, Sparkles, Target, TrendingUp, Trophy, Users,
  Wand2, Workflow, Wrench, Zap, type LucideIcon,
} from "lucide-react";

const icons = new Map<string, LucideIcon>(Object.entries({
  AppWindow, Award, BookOpen, Bot, Brain, Bug, Code, Code2, Cpu, Figma, FileText,
  Github, GraduationCap, Layers3, Lightbulb, MessageSquare, MousePointer, Network,
  Route, Search, Server, Shield, Sparkles, Target, TrendingUp, Trophy, Users,
  Wand2, Workflow, Wrench, Zap, ZapIcon: Zap,
}));

export function contentIcon(name: string) {
  return icons.get(name) ?? BookOpen;
}
