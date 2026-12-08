import { Separator } from '@bruceblay/materia-ui';

function SectionDivider({ children }: { children: string }) {
  return (
    <div className="section-divider">
      <Separator />
      <span className="mako-label section-divider-label">{children}</span>
      <Separator />
    </div>
  );
}

export default SectionDivider;
