"use client"
import { useLanguage } from "@/lib/language-context"
import { AlertCircle } from "lucide-react"

export default function AboutSection() {
  const { t } = useLanguage()

  return (
    <div className="lg:col-span-2">
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-block mb-4">
          <h2 className="text-4xl font-bold text-accent pb-2 border-b-4 border-accent">{t.about}</h2>
        </div>
        <h3 className="text-3xl font-bold text-primary mt-4 mb-6">{t.aboutTitle}</h3>
      </div>

      <div className="mb-6 p-6 bg-destructive/10 border-l-4 border-destructive rounded-lg animate-fade-in-up">
        <div className="flex items-start gap-3">
          <AlertCircle className="text-destructive flex-shrink-0 mt-1" size={24} />
          <div>
            <h4 className="font-bold text-destructive text-lg mb-3">{t.importantNotice}</h4>
            <p className="text-sm leading-relaxed text-foreground/90">
              भाऊ साहब भुस्कुटे शासकीय महाविद्यालय, टिमरनी, जिला हरदा महाविद्यालय के समस्त विद्यार्थियों को सूचित किया जाता है कि हाल
              ही में यह जानकारी संज्ञान में आई है कि कुछ विद्यार्थी महाविद्यालय के विभिन्न व्हाट्सएप समूहों एवं सोशल मीडिया माध्यमों से
              मोबाइल नंबर निकालकर विशेषकर छात्राओं को अनावश्यक कॉल या संदेश भेजते हैं। महाविद्यालय ऐसी किसी भी गतिविधि को अत्यंत
              गंभीरता से लेता है। इस प्रकार का कृत्य न केवल अनुशासनहीनता है बल्कि कानूनी अपराध भी है। यदि किसी भी विद्यार्थी द्वारा ऐसा
              किया जाना पाया जाता है तो उसके विरुद्ध निम्नानुसार कठोर कार्रवाई की जाएगी— महाविद्यालय के नियमों एवं अनुशासन संहिता के
              तहत सख्त अनुशासनात्मक कार्रवाई आवश्यक होने पर प्रकरण को पुलिस प्रशासन को सुपुर्द किया जाएगा दोषी विद्यार्थी के विरुद्ध
              कानूनी कार्रवाई भी सुनिश्चित की जाएगी सभी विद्यार्थी मर्यादा, अनुशासन और महाविद्यालय की गरिमा बनाए रखें। किसी भी
              प्रकार की शिकायत या सूचना तुरंत महाविद्यालय प्रशासन/प्राचार्य कार्यालय को दें। — प्राचार्य भाऊ साहब भुस्कुटे शासकीय
              महाविद्यालय, टिमरनी, जिला हरदा
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 text-foreground/80 leading-relaxed animate-fade-in-up">
        <p>{t.aboutText1}</p>
        <p>{t.aboutText2}</p>
        <p>{t.aboutText3}</p>
        <p>{t.aboutText4}</p>
        <p>{t.aboutText5}</p>
      </div>
    </div>
  )
}
