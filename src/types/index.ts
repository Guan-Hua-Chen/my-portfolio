import type { Component } from 'vue';

export interface Internship {
  org: string;
  company: string;
  role: string;
  period: string;
  title: string;
  desc: string;
  icon: Component;
  tags: string[];
  highlights: [string, string][];
}
