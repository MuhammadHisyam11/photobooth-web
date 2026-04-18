import type { PhotoTemplate } from '../../types/photobooth';

interface TemplateSelectorProps {
  templates: PhotoTemplate[];
  selectedTemplateId: string;
  onChange: (templateId: string) => void;
}

function getTemplateDescription(template: PhotoTemplate) {
  const totalShots = template.slots.length;
  const orientation = template.layoutType.startsWith('vertical') ? 'vertical' : 'horizontal';
  return `${totalShots} photos ${orientation} strip`;
}

export default function TemplateSelector({
  templates,
  selectedTemplateId,
  onChange,
}: TemplateSelectorProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {templates.map((template) => {
        const active = template.id === selectedTemplateId;

        return (
          <button
            key={template.id}
            type="button"
            onClick={() => onChange(template.id)}
            className={`overflow-hidden rounded-3xl border text-left transition ${
              active
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-200 bg-white hover:border-gray-400'
            }`}
          >
            <div className="aspect-[4/3] overflow-hidden bg-gray-100">
              <img
                src={template.thumbnailUrl || template.frameUrl}
                alt={template.name}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="p-4">
              <div className="text-base font-bold">{template.name}</div>
              <div className={`mt-1 text-sm ${active ? 'text-gray-200' : 'text-gray-500'}`}>
                {getTemplateDescription(template)}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}