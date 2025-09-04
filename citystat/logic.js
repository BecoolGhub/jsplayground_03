        console.log("hello world");
        const submit = document.querySelector('#submit');
        submit.addEventListener = ('click', selecting());

            const resultdiv = document.createElement('div');
            resultdiv.id = 'resultid';
            document.getElementById('container_main').appendChild(resultdiv);

        function selecting() {
            const city = document.getElementById('city');
            const cityName = city.options[city.selectedIndex].value;
            let population = 0, literacyRate = 0, language = 0;
        
            switch (cityName) {
                case 'chennai':
                    population = 563214;
                    literacyRate = 25;
                    language = 10;
                    break;
                case 'salem':
                    population = 563814;
                    literacyRate = 21;
                    language = 3;
                    break;
                case 'namakkal':
                    population = 563224;
                    literacyRate = 35;
                    language = 1;
                    break;
                case 'trichy':
                    population = 567214;
                    literacyRate = 15;
                    language = 3;
                    break;
                default:
                    break;
            }
            let text = `The indian city ${cityName} has a ${population} population , and the literacyrate is ${literacyRate} % and speaks ${language} `;
            console.log(text);
            document.getElementById('resultid').innerHTML = text;
            
        }

 /*            window.onload = function() {
    const submit = document.querySelector('#submit');
    submit.addEventListener('click', selecting);

    function selecting() {
        const city = document.getElementById('city');
        const cityName = city.options[city.selectedIndex].value;
        let population = 0, literacyRate = 0, language = 0;

        switch (cityName) {
            case 'chennai':
                population = 563214;
                literacyRate = 25;
                language = 10;
                break;
            case 'salem':
                population = 563814;
                literacyRate = 21;
                language = 3;
                break;
            case 'namakkal':
                population = 563224;
                literacyRate = 35;
                language = 1;
                break;
            case 'trichy':
                population = 567214;
                literacyRate = 15;
                language = 3;
                break;
            default:
                break;
        }

        let text = `The Indian city ${cityName} has a population of ${population}, a literacy rate of ${literacyRate}% and speaks ${language} language(s).`;
        document.getElementById('resultId').innerHTML = text;
    }
}; */