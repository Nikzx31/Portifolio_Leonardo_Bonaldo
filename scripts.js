const form =  document.getElementById('form');
const campos = document.querySelectorAll('.required');
const spans = document.querySelectorAll('.span_required')
const emailRegex = /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/;

form.addEventListener('submit',(event) => { 
    event.preventDefault();
    const isNameValid = nameValidate();
    const isEmailValid = emailValidate();

    if (isNameValid && isEmailValid) {
    alert('Enviado com sucesso!');
    }
});


function setError(index){ 
    campos[index].style.border = "3px solid #E04941"
    spans[index].style.display = 'block';
}


function removeError(index){ 
    campos[index].style.border = "";
    spans[index].style.display = 'none';
}


function nameValidate(){ 
    if(campos[0].value.length < 3){ 
        setError(0);
        return false;
    }else{ 
        removeError(0);
        return true;
    }
}


function emailValidate(){ 
    if(!emailRegex.test(campos[1].value)){
        setError(1);
        return fals;e
    }else { 
        removeError(1);
        return true;
    }
}
