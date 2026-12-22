import PersonalData from "./MyData/PersonalData"
import PasswordData from "./MyData/PasswortData";
import NewsletterCard from "./MyData/Newsletter"



export default function MyData() {

    return (
        <div className="flex flex-col">




            <div className="flex flex-col ">

                <div>
                    <h1 className="text-3xl font-bold  ">
                        Meine Daten
                    </h1>

                    <p className="mt-2 text-zinc-500">
                        Verwalten Sie Ihre persönlichen Informationen und Einstellungen.
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <PersonalData />

            
                        <PasswordData />
              
                        <NewsletterCard />



                </div>
            </div>
        </div>
    )
}