// Placeholder for AI prompt templates
// This file will contain prompt templates for generating case studies

export const CASE_STUDY_PROMPT_TEMPLATE = `
Generate a professional case study for an interior design project with the following details:

Project Type: {projectType}
Space Size: {spaceSize}
Design Style: {designStyle}
Key Challenges: {challenges}
Solutions Implemented: {solutions}
Materials Used: {materials}

Please structure the case study with the following sections:
1. Project Overview
2. Design Challenge
3. Solution Approach
4. Materials and Finishes
5. Results and Impact

Use a professional, engaging tone suitable for a luxury interior design studio portfolio.
`;

export const DESIGN_ADVISOR_PROMPT_TEMPLATE = `
You are an expert interior design consultant for a luxury design studio. A client has asked for advice on:

Client Query: {clientQuery}
Project Type: {projectType}
Budget Range: {budgetRange}
Timeline: {timeline}

Provide professional, detailed advice that demonstrates expertise in luxury interior design. Include specific recommendations for materials, layouts, or design elements where appropriate.
`;