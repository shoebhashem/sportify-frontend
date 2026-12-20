import React from "react";
import { Link } from "react-router-dom";

const Section = ({ emoji, title, children }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
      <span>{emoji}</span>
      {title}
    </h2>
    <div className="space-y-3 text-gray-700 leading-relaxed">
      {children}
    </div>
  </div>
);

const Rule = ({ children }) => (
  <div className="flex gap-3">
    <span className="text-blue-400 mt-1 flex-shrink-0">▸</span>
    <p>{children}</p>
  </div>
);

const RulesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">

        {/* Back link */}
        <div className="mb-6">
          <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
            ← Tillbaka
          </Link>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-600 mb-2">Regler</h1>
          <p className="text-gray-500 text-sm">goodVibes FC</p>
        </div>

        {/* Philosophy */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-6 mb-6 text-white">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span>⚽</span> Filosofin bakom goodVibes
          </h2>
          <div className="space-y-3 leading-relaxed text-blue-50">
            <p>
              Vi samlas. Vi spelar. Vi trivs tillsammans.
            </p>
            <p>
              goodVibes handlar om mer än fotboll — det handlar om gemenskapen.
              Vi kommer från olika kulturer, bakgrunder och delar av världen,
              men på planen försvinner alla gränser. Det enda som förenar oss
              är kärleken till spelet och viljan att röra på sig tillsammans.
            </p>
            <p>
              Vi spelar hårt. Vi spelar schyst. Vi utmanar varandra och ger
              allt på planen — men aldrig på bekostnad av respekten för
              varandra. Det som betyder mest är att vi mår bra, att vi
              skrattar, svettas och delar de stunderna.
            </p>
            <p className="font-semibold text-white">
              Resultatet? Det är bara en bonus.
            </p>
          </div>
        </div>

        {/* CL Win */}
        <Section emoji="🏆" title="CL-vinst">
          <p className="font-medium text-gray-800 mb-2">
            CL-vinsten avgörs under sessionens huvudrunda och gäller det lag som presterar bäst.
          </p>

          <p className="font-semibold text-gray-700 mt-4 mb-2">Vid 2 lag:</p>
          <Rule>Spelas i best-of-3 — det lag som vinner flest av tre matcher vinner CL.</Rule>
          <Rule>Varje match spelas till 5 mål. Det lag som först når 5 mål vinner den matchen.</Rule>
          <Rule>
            Om tiden tar slut innan alla tre matcher är avgjorda avgörs CL-vinsten via straffsparksserie.
            Båda lagen måste fortsätta spela så länge tid finns — straff används enbart när
            tiden verkligen är slut. Lagen lägger varsin straff omväxlande och fortsätter
            tills en vinnare är avgjord.
          </Rule>

          <p className="font-semibold text-gray-700 mt-4 mb-2">Vid 3 lag:</p>
          <Rule>Det lag som först vinner 5 matcher totalt vinner CL.</Rule>
          <Rule>
            Om tiden tar slut är det laget med flest vinster vid den tidpunkten som vinner CL.
          </Rule>
          <Rule>
            Står det lika mellan två eller fler lag när tiden är ute avgörs det via straffsparksserie.
            Lagen lägger varsin straff omväxlande — och fortsätter tills en vinnare är avgjord.
          </Rule>
        </Section>

        {/* EL Win */}
        <Section emoji="🥈" title="EL-vinst">
          <p>
            Efter att CL-vinsten är avgjord fortsätter de lag (eller spelare) som fortfarande är
            aktiva med att spela om EL-vinsten.
          </p>
          <Rule>
            Lagen bedömer tillsammans hur mycket tid som finns kvar och kommer överens om ett
            antal mål eller matcher som krävs för att vinna EL.
          </Rule>
          <Rule>
            Det är upp till de kvarvarande lagen att bestämma formatet — det viktiga är att
            alla är överens innan spelet sätter igång.
          </Rule>
        </Section>

        {/* Hands & Fouls */}
        <Section emoji="🤚" title="Händer och frisparkar">
          <p className="font-semibold text-gray-700 mb-2">Hands:</p>
          <Rule>
            Medveten hands inom straffområdet räknas som mål direkt för det anfallande laget.
          </Rule>
          <Rule>
            Omedveten hands inom straffområdet ger inte mål — motståndarlagets målvakt tar
            tillbaka bollen och spelar ut igen.
          </Rule>

          <p className="font-semibold text-gray-700 mt-4 mb-2">Frisparkar:</p>
          <Rule>
            Om en frispark utdöms inom straffområdet och situationen bedöms ha kunnat leda
            till mål, tilldelas det anfallande laget en straff.
          </Rule>
          <Rule>
            Övriga frisparkar — oavsett var på planen — innebär att motståndarlagets målvakt
            tar bollen och spelar ut igen därifrån.
          </Rule>
        </Section>

        {/* Footer note */}
        <p className="text-center text-xs text-gray-400 mt-2 mb-8">
          Reglerna kan justeras av spelarna gemensamt innan varje session. Good vibes first. 🤝
        </p>

      </div>
    </div>
  );
};

export default RulesPage;
