import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../resources/css/app.css';
import { ShowroomApp } from '@/components/showroom/ShowroomApp';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <ShowroomApp />
    </StrictMode>
);
