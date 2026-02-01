import React from 'react';

interface RelatedServicesProps {
  currentServiceId: string;
}

const RelatedServices: React.FC<RelatedServicesProps> = ({ currentServiceId }) => {
  return (
    <div className="p-4 text-center">
      <h2 className="text-2xl font-bold text-rtl">خدمات ذات صلة (Related Services for {currentServiceId})</h2>
      <p className="text-rtl">محتوى خدمات ذات صلة قيد التحميل...</p>
    </div>
  );
};

export default RelatedServices;
