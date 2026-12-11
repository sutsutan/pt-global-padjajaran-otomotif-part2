import { Head } from '@inertiajs/react';
import { ShowroomApp } from '@/components/showroom/ShowroomApp';

export default function Welcome() {
    return (
        <>
            <Head>
                <title>PT Global Padjajaran Otomotif - Exportir Resmi Multi-Brand</title>
                <meta
                    name="description"
                    content="Exportir resmi 7 brand sepeda motor konvensional dan listrik di Indonesia: Yamaha, Suzuki, Honda, Kawasaki, WMoto, SM Sport, dan Yadea."
                />
            </Head>
            <ShowroomApp />
        </>
    );
}
