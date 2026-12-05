import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AutomationFlowSimulator } from '../components/ui/AutomationFlowSimulator';

export function Automation() {
  return (
    <section className="section-pad bg-pryonx-dark-bg">
      <div className="container-custom">
        <Reveal className="max-w-2xl mb-12">
          <SectionHeading
            eyebrow="Automation"
            title="Connect the steps your team repeats every day."
            description="We map your current workflow, find the manual handoffs, and automate the parts that don't need a human decision."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <AutomationFlowSimulator />
        </Reveal>
      </div>
    </section>
  );
}
