export function GET() {
  const content = `# MaxLiving Chiropractic - Dripping Springs

> Chiropractor in Dripping Springs, TX serving families across the Texas Hill Country

## About
MaxLiving Chiropractic in Dripping Springs is led by Dr. Courtney Lampkin, D.C., a Webster Technique certified chiropractor specializing in prenatal, pediatric, and whole-family chiropractic care. The practice follows the MaxLiving 5 Essentials framework: Core Chiropractic, Nutrition, Mindset, Oxygen & Exercise, and Minimize Toxins.

## Doctor
- Dr. Courtney Lampkin, D.C.
- Belhaven University (2017), Life University D.C. (2021)
- Webster Technique Certified (ICPA)
- MaxLiving Certified

## Services
- Chiropractic Adjustments
- Advanced Spinal Correction
- Prenatal Chiropractic Care (Webster Technique)
- Pediatric Chiropractic Care
- Massage Therapy
- Nutritional Guidance
- Personalized Care Plans (5 Essentials)
- X-rays & Diagnostic Services
- Corrective Exercises
- Detoxification Programs

## Contact
- Phone: (512) 503-3833
- Address: 2001 US-290, Suite 107, Dripping Springs, TX 78620
- Email: info@maxlivingdrippingsprings.com

## Hours
- Monday: 7:15 AM - 2:00 PM
- Tuesday: 3:00 PM - 6:00 PM
- Wednesday: 7:15 AM - 2:00 PM
- Thursday: 3:00 PM - 6:00 PM
- Friday: 7:15 AM - 12:00 PM
- Saturday-Sunday: Closed

## Service Area
Dripping Springs, Austin, Bee Cave, Lakeway, Oak Hill, Wimberley, Buda, Kyle, Cedar Park, Round Rock

## Links
- Website: https://maxlivingdrippingsprings.com
- Instagram: https://www.instagram.com/maxlivingdrippingsprings/
- Google Maps: https://www.google.com/maps/place/MaxLiving+Chiropractic+-+Dripping+Springs/
`;

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
