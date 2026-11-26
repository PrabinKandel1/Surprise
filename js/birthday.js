(()=>{
  'use strict';
  const audio=document.getElementById('birthdayAudio');
  const welcome=document.getElementById('welcomeScreen');
  const enter=document.getElementById('enterBirthday');
  const music=document.getElementById('musicControl');
  const icon=document.getElementById('musicIcon');
  const musicText=document.getElementById('musicText');
  const volume=document.getElementById('musicVolume');
  const volumeValue=document.getElementById('volumeValue');
  if(!audio||!welcome||!enter||!music)return;
  const heroPhoto=document.getElementById('heroPhoto');
  if(heroPhoto)heroPhoto.addEventListener('error',()=>{heroPhoto.src='assets/photos/photo-04.jpg';},{once:true});

  const setPlaybackUI=()=>{
    const playing=!audio.paused;
    icon.textContent=playing?'Ⅱ':'▶';
    music.classList.toggle('paused',!playing);
    music.setAttribute('aria-pressed',String(playing));
    music.setAttribute('aria-label',playing?'Pause background music':'Play background music');
    musicText.textContent=playing?'Our little melody':'Play our little melody';
  };
  audio.volume=.34;
  setPlaybackUI();
  enter.addEventListener('click',()=>{
    welcome.classList.add('dismissed');
    const attempt=audio.play();
    if(attempt&&typeof attempt.catch==='function')attempt.catch(()=>{musicText.textContent='Tap for music';});
  });
  music.addEventListener('click',()=>{
    if(audio.paused){const attempt=audio.play();if(attempt&&typeof attempt.catch==='function')attempt.catch(()=>{musicText.textContent='Music unavailable';});}
    else audio.pause();
  });
  audio.addEventListener('play',setPlaybackUI);
  audio.addEventListener('pause',setPlaybackUI);
  audio.addEventListener('error',()=>{musicText.textContent='Music unavailable';music.setAttribute('aria-label','Music unavailable');});
  volume?.addEventListener('input',()=>{
    audio.volume=Number(volume.value)/100;
    if(volumeValue)volumeValue.textContent=`${volume.value}%`;
  });

  const captions=[
    'A little memory I want to keep close.','A smile that makes the frame feel warmer.','One of those moments worth remembering.','A favourite kind of ordinary: us.','A small snapshot from our story.','I hope we make many more like this.','You, being wonderfully you.','A moment I am glad we got to keep.','A memory that still makes me smile.','A little piece of our journey.','A day, a place, a feeling—ours.','A frame full of little feelings.','A moment with a place in my heart.','More memories still waiting for us.','One more reason to celebrate you.','A picture, and a hundred things it reminds me of.','A little love tucked into a photograph.','A chapter I am grateful for.','The kind of moment I wish I could frame.','Our story, one memory at a time.','And so many more moments to come.'
  ];
  const gallery=document.getElementById('memoryGallery');
  const lightbox=document.getElementById('photoLightbox');
  const lightboxImage=document.getElementById('lightboxImage');
  const lightboxCaption=document.getElementById('lightboxCaption');
  const lightboxCount=document.getElementById('lightboxCount');
  let activePhoto=0,lastPhotoTrigger=null;
  const photos=[];
  if(gallery){
    for(let i=1;i<=21;i++){
      const figure=document.createElement('button');
      figure.type='button';figure.className='memory-card reveal';
      figure.style.setProperty('--tilt',i%2?' -1.4deg':'1.2deg');
      figure.setAttribute('aria-label',`Open photograph ${i}: ${captions[i-1]}`);
      const img=document.createElement('img');
      img.src=`assets/photos/photo-${String(i).padStart(2,'0')}.webp`;
      img.alt=`Personal photo memory ${i}`;img.loading='lazy';img.decoding='async';
      img.onerror=()=>{img.src=`assets/photos/photo-${String(i).padStart(2,'0')}.jpg`;};
      const cap=document.createElement('span');cap.textContent=captions[i-1];
      figure.append(img,cap);gallery.append(figure);
      photos.push({src:img.src,alt:img.alt,caption:captions[i-1],element:figure});
      figure.addEventListener('click',()=>openPhoto(i-1,figure));
    }
  }
  function renderPhoto(){
    const photo=photos[activePhoto];if(!photo)return;
    lightboxImage.src=photo.src;lightboxImage.alt=photo.alt;
    lightboxCaption.textContent=photo.caption;
    lightboxCount.textContent=`${String(activePhoto+1).padStart(2,'0')} / ${photos.length}`;
  }
  function openPhoto(index,trigger){
    activePhoto=(index+photos.length)%photos.length;lastPhotoTrigger=trigger||null;
    renderPhoto();lightbox.classList.add('show');lightbox.setAttribute('aria-hidden','false');
    document.body.classList.add('modal-open');document.getElementById('lightboxClose').focus();
  }
  function closePhoto(){lightbox.classList.remove('show');lightbox.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');lastPhotoTrigger?.focus();}
  document.getElementById('lightboxClose')?.addEventListener('click',closePhoto);
  document.getElementById('photoPrev')?.addEventListener('click',()=>{activePhoto=(activePhoto-1+photos.length)%photos.length;renderPhoto();});
  document.getElementById('photoNext')?.addEventListener('click',()=>{activePhoto=(activePhoto+1)%photos.length;renderPhoto();});
  lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closePhoto();});

  const observer=window.IntersectionObserver?new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.1,rootMargin:'0px 0px -35px 0px'}):null;
  document.querySelectorAll('.reveal').forEach(el=>{if(observer)observer.observe(el);else el.classList.add('visible');});

  const starMessage=document.getElementById('starMessage');
  document.querySelectorAll('.memory-star').forEach(star=>star.addEventListener('click',()=>{
    if(starMessage){starMessage.textContent=star.dataset.message||'A little reminder, just for you. ♡';starMessage.classList.remove('star-pop');void starMessage.offsetWidth;starMessage.classList.add('star-pop');}
    star.setAttribute('aria-pressed','true');
  }));

  const letters={
    miss:{title:'When you miss me',copy:'If you are reading this because you miss me, I hope this little page makes the distance feel softer for a moment. Think of one memory that makes you smile, take a breath, and remember that the small moments we share matter. Until the next one, take good care of yourself. ♡'},
    doubt:{title:'When you doubt yourself',copy:'Please do not let one difficult day convince you that you are not capable. You are allowed to learn slowly, ask questions, change your plans and begin again. You do not have to prove your worth by being perfect. I hope you give yourself the same patience you give the people you care about.'},
    tired:{title:'When you feel tired',copy:'You can pause. You can rest without feeling guilty, and you do not have to solve everything today. Drink some water, take a little space, and let the next step wait until you are ready. Your wellbeing matters more than a rushed finish.'},
    happy:{title:'When something wonderful happens',copy:'I hope you let yourself enjoy it fully. Celebrate the effort that brought you here, remember how far you have come, and take a picture if you want to keep the moment. Your good news deserves room to be celebrated. I hope there are many more moments like this.'}
  };
  const letterModal=document.getElementById('letterModal');
  const letterTitle=document.getElementById('letterModalTitle');
  const letterCopy=document.getElementById('letterModalCopy');
  const closeLetter=document.getElementById('closeLetter');
  let letterTrigger=null;
  document.querySelectorAll('.envelope').forEach(button=>button.addEventListener('click',()=>{
    const letter=letters[button.dataset.letter];if(!letter)return;
    letterTrigger=button;letterTitle.textContent=letter.title;letterCopy.textContent=letter.copy;
    letterModal.classList.add('show');letterModal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');closeLetter.focus();
  }));
  function hideLetter(){letterModal.classList.remove('show');letterModal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');letterTrigger?.focus();}
  closeLetter?.addEventListener('click',hideLetter);
  letterModal?.addEventListener('click',e=>{if(e.target===letterModal)hideLetter();});

  const giftButton=document.getElementById('openGift');
  const gift=document.getElementById('giftInside');
  giftButton?.addEventListener('click',()=>{
    gift?.classList.add('show');giftButton.disabled=true;
    giftButton.textContent='A little love, just for you ♡';
    giftButton.setAttribute('aria-expanded','true');
    gift?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
  });

  document.addEventListener('keydown',e=>{
    if(lightbox?.classList.contains('show')){
      if(e.key==='Escape')closePhoto();
      if(e.key==='ArrowRight'){activePhoto=(activePhoto+1)%photos.length;renderPhoto();}
      if(e.key==='ArrowLeft'){activePhoto=(activePhoto-1+photos.length)%photos.length;renderPhoto();}
    }else if(letterModal?.classList.contains('show')&&e.key==='Escape')hideLetter();
  });
})();
