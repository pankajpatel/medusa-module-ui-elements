import React from 'react';
import CtaForm from './CtaForm';

interface LinkFormProps {
  data: any;
  onChange: (data: any) => void;
}

const LinkForm: React.FC<LinkFormProps> = ({ data, onChange }) => {
  const handleCtaChange = (updatedCta: any) => {
    onChange({
      ...data,
      cta: updatedCta
    });
  };

  return (
    <div>
      <CtaForm 
        data={data.cta} 
        onChange={handleCtaChange} 
      />
    </div>
  );
};

export default LinkForm;