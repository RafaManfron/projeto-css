function maskCpf(value){
  return value
    .replace(/\D/g,'')
    .replace(/(\d{3})(\d)/,'$1.$2')
    .replace(/(\d{3})(\d)/,'$1.$2')
    .replace(/(\d{3})(\d{1,2})$/,'$1-$2')
}

function maskPhone(value){
  return value
    .replace(/\D/g,'')
    .replace(/^(\d{2})(\d)/g,'($1) $2')
    .replace(/(\d)(\d{4})$/,'$1-$2')
}

function maskCep(value){
  return value.replace(/\D/g,'').replace(/(\d{5})(\d)/,'$1-$2')
}

document.addEventListener('DOMContentLoaded', function(){
  // masks
  var cpf = document.getElementById('cpf');
  if(cpf){
    cpf.addEventListener('input', function(e){ e.target.value = maskCpf(e.target.value) });
  }
  var tel = document.getElementById('telefone');
  if(tel){
    tel.addEventListener('input', function(e){ e.target.value = maskPhone(e.target.value) });
  }
  var cep = document.getElementById('cep');
  if(cep){
    cep.addEventListener('input', function(e){ e.target.value = maskCep(e.target.value) });
  }

  // form submission (simple)
  var form = document.getElementById('vol-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if(!form.checkValidity()){
        document.getElementById('form-msg').textContent = 'Por favor, corrija os campos destacados.';
        form.reportValidity();
        return;
      }
      var name = document.getElementById('nome').value;
      document.getElementById('form-msg').textContent = 'Inscrição recebida — obrigado, ' + name + '!';
      form.reset();
    });
  }
});

function openDonateSim(){
  var modal = document.getElementById('donate-sim');
  if(modal){ modal.classList.add('is-open'); modal.setAttribute('aria-hidden','false') }
}
function closeModal(id){
  var modal = document.getElementById(id);
  if(modal){ modal.classList.remove('is-open'); modal.setAttribute('aria-hidden','true') }
}

