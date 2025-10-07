'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function FortalezaMexicanaPage() {
  const [isSpanish, setIsSpanish] = useState(false);

  return (
    <>
      <Head>
        <title>
          {isSpanish
            ? 'Fortaleza Mexicana | CREAR Lab'
            : 'Fortaleza Mexicana | CREAR Lab'}
        </title>
        <meta
          name="description"
          content={
            isSpanish
              ? 'Fortaleza Mexicana: Un estudio sobre resiliencia, violencia y salud mental en familias rurales mexicanas.'
              : 'Fortaleza Mexicana: A study on resilience, violence, and mental health among rural Mexican families.'
          }
        />
        <meta
          name="keywords"
          content="Fortaleza Mexicana, CREAR Lab, rural Mexico, resilience, violence, family, adolescent, psychology"
        />
      </Head>

      <main className="px-6 py-20 max-w-6xl mx-auto text-gray-800">
        {/* ===== Language Toggle ===== */}
        <div className="flex justify-end mb-8">
          <button
            onClick={() => setIsSpanish(!isSpanish)}
            className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
          >
            {isSpanish ? 'English' : 'Español'}
          </button>
        </div>

        {/* ===== Header Section ===== */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="md:w-2/3">
            <h1 className="text-3xl font-bold mb-4">Fortaleza Mexicana</h1>
            <p className="leading-relaxed text-gray-700">
              {isSpanish ? (
                <>
                  México es el segundo país más poblado de América Latina, con
                  más de 12.7 millones de personas rurales e indígenas (World
                  Population Review, 2019). Sin embargo, existe una escasez de
                  investigación sobre las familias rurales mexicanas. Este
                  estudio de métodos mixtos, <strong>Fortaleza Mexicana</strong>{' '}
                  (Resiliencia Mexicana), explora las experiencias de las
                  familias mexicanas con la violencia. Específicamente, este
                  proyecto se centró en 200 díadas de padres y adolescentes que
                  viven en una comunidad rural de bajos recursos en México e
                  incluyó 200 encuestas de padres y adolescentes y 32
                  entrevistas semiestructuradas individuales.
                </>
              ) : (
                <>
                  Mexico is the second most populated country in Latin America
                  with over 12.7 million rural indigenous people (World
                  Population Review, 2019). However, there is a lack of research
                  examining Mexican rural families. This mixed methods study,{' '}
                  <strong>Fortaleza Mexicana</strong> (Mexican Resilience),
                  explored Mexican families’ experiences with violence.
                  Specifically, this project focused on 200 parent–adolescent
                  dyads living in a low-income, rural neighborhood in Mexico and
                  included 200 surveys and 32 semi-structured interviews.
                </>
              )}
            </p>
          </div>

          {/* ===== Logo ===== */}
          <div className="md:w-1/3 flex justify-center">
            <div className="h-48 w-48 flex items-center justify-center rounded-full bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#C9E9FF] via-[#EAF8D9] to-[#F9E0E3] shadow">
              <Image
                src="/images/fortaleza.png"
                alt="Fortaleza Mexicana Logo"
                width={160}
                height={160}
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* ===== Goals Section ===== */}
        <section className="grid md:grid-cols-2 gap-8 mb-20">
          {isSpanish ? (
            <>
              <p>
                Explorar las creencias, aspiraciones y expectativas educativas
                de los padres mexicanos para sus adolescentes.
              </p>
              <p>
                Evaluar los resultados de salud mental de padres y adolescentes
                mexicanos (estrés percibido, síntomas depresivos y síntomas de
                TEPT).
              </p>
              <p>
                Explorar las experiencias de los padres y adolescentes mexicanos
                con la exposición a la violencia, las estrategias de
                afrontamiento y la comunicación sobre la violencia.
              </p>
              <p>
                Explorar los determinantes y barreras familiares para la
                utilización de servicios de salud mental.
              </p>
            </>
          ) : (
            <>
              <p>
                Explore Mexican parents’ educational beliefs, aspirations, and
                expectations for their adolescents.
              </p>
              <p>
                Assess Mexican parent and adolescent mental health outcomes
                (perceived stress, depressive symptoms, and PTSD symptoms).
              </p>
              <p>
                Examine parent–adolescent experiences with violence exposure,
                coping strategies, and communication about violence.
              </p>
              <p>
                Identify families’ determinants of and barriers to mental health
                service utilization.
              </p>
            </>
          )}
        </section>

        {/* ===== Publications Section ===== */}
        <section>
          <h2 className="text-2xl font-semibold text-center mb-8">
            {isSpanish
              ? 'Publicaciones de Fortaleza Mexicana'
              : 'Fortaleza Mexicana Publications'}
          </h2>

          <div className="space-y-6 text-gray-700">
            <p>
              Medrano, A. S., Davila, S. A., Labrousse, D., Adame Montelongo, E.
              S., & Williams, E.-D. G. (2025). Disentangling machismo and
              caballerismo: Mental health help-seeking in rural Mexico.
              <i> Journal of Rural Mental Health.</i> Advance online
              publication.{' '}
              <a
                href="https://doi.org/10.1037/rmh0000291"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline inline-flex items-center"
              >
                DOI: 10.1037/rmh0000291
                <span className="ml-1">🔗</span>
              </a>
            </p>

            <p>
              Davila, S. A., Martinez, A., & Medrano, A. S. (2025). Navigating
              familial and economic stressors: Examining resilience and cohesion
              as protective factors for rural Mexican adolescents.
              <i> Cultural Diversity & Ethnic Minority Psychology.</i>{' '}
              <a
                href="https://doi.org/10.1037/cdp0000754"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline inline-flex items-center"
              >
                DOI: 10.1037/cdp0000754
                <span className="ml-1">🔗</span>
              </a>
            </p>

            <p>
              Mora, A. S., Gutiérrez, L. M., & Ceballo, R. (2024). The role of
              parent–adolescent communication among youth exposed to
              neighborhood violence in rural Mexico.
              <i> Families in Society,</i> 1–18.{' '}
              <a
                href="https://doi.org/10.1177/10443894231222942"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline inline-flex items-center"
              >
                DOI: 10.1177/10443894231222942
                <span className="ml-1">🔗</span>
              </a>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
