(async () => {
  const content = document.querySelector('#release-content');
  const navigation = document.querySelector('#release-navigation');
  const params = new URLSearchParams(location.search);
  const janaAdminPreview = params.get('usertype') === 'jana-admin';
  const notifyParent = (type,details = {}) => {
    if (window.parent !== window) window.parent.postMessage({type,...details},location.protocol === 'file:' ? '*' : location.origin);
  };
  const escapeHtml = value => String(value).replace(/[&<>"']/g,char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);
  const titleCase = value => String(value).toLowerCase().replace(/(^|[\s/(-])([a-z])/g,(_,separator,letter) => `${separator}${letter.toUpperCase()}`);
  try {
    const archive = window.lhClientReleaseArchive;
    if (!archive?.length || archive.some(release => !release)) throw new Error('Release notes are unavailable. Reload the page to try again.');
    const historical = archive[0];
    const sharedSectionIds = new Set(['about-jana','company-overview','product-overview','product','system-requirements','requirements','contact']);
    const clientSections = release => {
      const sections = new Map();
      const titles = {overview:'Release Overview',enhancements:'Enhancements',fixes:'Bug Fixes','known-issues':'Known Issues'};
      const getSection = (kind,id = kind) => {
        if (!sections.has(kind)) sections.set(kind,{id,title:titles[kind],paragraphs:[],items:[],details:[],groups:[]});
        return sections.get(kind);
      };
      const appendContent = (target,source) => {
        for (const key of ['paragraphs','items','details']) target[key].push(...(source[key] || []));
      };
      for (const section of release.sections.filter(section => !sharedSectionIds.has(section.id))) {
        const kind = /overview/.test(section.id) ? 'overview' : /fix/.test(section.id) ? 'fixes' : section.id === 'known-issues' ? 'known-issues' : 'enhancements';
        let target = getSection(kind,['new-features','recent-update'].includes(section.id) ? kind : section.id);
        if (['new-features','recent-update'].includes(section.id)) {
          target.groups.push({...section},...(section.groups || []));
          continue;
        }
        appendContent(target,section);
        for (const group of section.groups || []) {
          const marker = {'enhancements':'enhancements','bug fixes':'fixes','known issues':'known-issues'}[group.title.trim().toLowerCase()];
          if (marker) {
            target = getSection(marker);
            appendContent(target,group);
            target.groups.push(...(group.subsections || []));
          } else {
            if (group.title.trim().toLowerCase() === 'new features') target = getSection('enhancements');
            target.groups.push(group);
          }
        }
      }
      return Object.keys(titles).filter(kind => sections.has(kind)).map(kind => sections.get(kind));
    };
    const releases = [
      {version:'27.1.0',draft:true,sections:[
        {id:'overview',title:'Release Notes Pending',paragraphs:[
          'Release notes have not yet been supplied for 27.1.0. This is the current app version displayed in the prototype, not a published release announcement.',
          'The available historical release notes are included below. New releases can be added to this archive as their notes become available.'
        ]}
      ]},
      ...archive.map(release => ({...release,sections:clientSections(release)}))
    ];
    const releaseId = release => `release-${release.version.replaceAll('.','-')}`;
    const sectionId = (release,section) => `${releaseId(release)}-${section.id}`;
    const activeRelease = releases.find(release => location.hash === `#${releaseId(release)}` || location.hash.startsWith(`#${releaseId(release)}-`)) || releases[0];
    navigation.innerHTML = releases.map(release => `<div class="release-navigation-item"><div class="release-navigation-heading">
      <a class="release-link" href="#${releaseId(release)}" ${release === activeRelease ? 'aria-current="location"' : ''}><span class="release-version-number">${escapeHtml(release.version)}${release.draft ? ' - Draft' : ''}</span></a>
      <button class="release-toggle" type="button" aria-label="Expand ${escapeHtml(release.version)}" aria-expanded="false" aria-controls="${releaseId(release)}-subheadings"><span aria-hidden="true"></span></button></div>
      <ul id="${releaseId(release)}-subheadings" hidden>${release.sections.map(section => `<li><a href="#${sectionId(release,section)}">${escapeHtml(titleCase(section.title))}</a></li>`).join('')}</ul></div>`).join('');
    const renderList = items => items?.length ? `<ul>${items.map(text => `<li>${escapeHtml(text)}</li>`).join('')}</ul>` : '';
    const renderGroup = group => `<h4${/^(enhancements|bug fixes)$/i.test(group.title.trim()) ? ' class="release-section-heading"' : ''}>${escapeHtml(group.title)}</h4>
      ${(group.paragraphs || []).map(text => `<p>${escapeHtml(text)}</p>`).join('')}
      ${renderList(group.items)}
      ${(group.subsections || []).map(subsection => `<h5>${escapeHtml(subsection.title)}</h5>
        ${(subsection.paragraphs || []).map(text => `<p>${escapeHtml(text)}</p>`).join('')}
        ${renderList(subsection.items)}`).join('')}`;
    const renderSection = (section,id) => `<h3${id ? ` id="${escapeHtml(id)}"` : ''}>${escapeHtml(section.title)}</h3>
      ${(section.paragraphs || []).map(text => `<p>${escapeHtml(text)}</p>`).join('')}
      ${section.details?.length ? `<dl class="release-details">${section.details.map(([key,value]) => `<dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd>`).join('')}</dl>` : ''}
      ${renderList(section.items)}
      ${(section.groups || []).map(renderGroup).join('')}`;
    const aboutArchive = window.lhClientReleaseArchive;
    if (!aboutArchive?.length) throw new Error('About Lighthouse TIMP content is unavailable. Reload the page to try again.');
    const findSharedSection = ids => aboutArchive.flatMap(release => release.sections).find(section => ids.includes(section.id));
    const aboutSections = [
      ['About JANA',['about-jana','company-overview']],
      ['Product Overview',['product-overview']],
      ['System Requirements',['requirements','system-requirements']],
      ['Contact',['contact']]
    ].map(([title,ids]) => {
      const section = findSharedSection(ids);
      if (!section) throw new Error(`The ${title} content is unavailable. Reload the page to try again.`);
      return {...section,title};
    });
    const panel = document.querySelector('#release-about');
    const trigger = document.querySelector('#release-about-trigger');
    const panelContent = document.querySelector('#release-about-content');
    const closeButton = document.querySelector('#release-about-close');
    let returnFocus = trigger;
    panelContent.innerHTML = aboutSections.map(section => `<section>${renderSection(section)}</section>`).join('');
    const open = (opener = trigger) => {
      if (panel.classList.contains('is-open')) return;
      returnFocus = opener;
      panel.inert = false;
      panel.setAttribute('aria-hidden','false');
      panel.classList.add('is-open');
      panelContent.scrollTop = 0;
      opener.setAttribute('aria-expanded','true');
      closeButton.focus({preventScroll:true});
      notifyParent('lh-release-about-opened');
    };
    const close = () => {
      if (!panel.classList.contains('is-open')) return;
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden','true');
      panel.inert = true;
      returnFocus.setAttribute('aria-expanded','false');
      if (returnFocus.isConnected) returnFocus.focus({preventScroll:true});
      notifyParent('lh-release-about-closed');
    };
    trigger.addEventListener('click',() => open(trigger));
    closeButton.addEventListener('click',close);
    panel.addEventListener('keydown',event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      close();
    });
    document.querySelector('#release-toolbar').hidden = window.parent !== window;
    window.lhReleaseAbout = {open};
    const measureAboutLayout = () => {
      const contentLeft = window.innerWidth > 760 ? document.querySelector('.release-layout > aside').getBoundingClientRect().right : 0;
      panel.style.setProperty('--release-about-left',`${contentLeft}px`);
      return {contentLeft};
    };
    window.addEventListener('resize',() => notifyParent('lh-release-about-layout',measureAboutLayout()));
    window.addEventListener('message',event => {
      if (window.parent === window || event.source !== window.parent) return;
      if (event.origin !== (location.protocol === 'file:' ? 'null' : location.origin)) return;
      if (event.data?.type === 'lh-release-about-request-ready') notifyParent('lh-release-about-ready',{html:panelContent.innerHTML,...measureAboutLayout()});
      if (event.data?.type === 'lh-release-about-open') open();
    });
    notifyParent('lh-release-about-ready',{html:panelContent.innerHTML,...measureAboutLayout()});
    const publicPreviewNotice = janaAdminPreview
      ? '<p class="release-public-preview-notice" role="note">Internal release notes are unavailable on this public preview. The archive below contains public client release notes.</p>'
      : '';
    content.innerHTML = `${publicPreviewNotice}<article>${releases.map(release => `<section class="release" id="${releaseId(release)}" aria-labelledby="${releaseId(release)}-title">
        <h2 id="${releaseId(release)}-title">${escapeHtml(release.version)}</h2>
        ${!release.draft && release.date && release.date !== 'Supplied client release document' ? `<p class="release-meta">${escapeHtml(release.date)}</p>` : ''}
        ${release.sections.map(section => `<section id="${sectionId(release,section)}" aria-labelledby="${sectionId(release,section)}-title">
          ${renderSection(section,`${sectionId(release,section)}-title`)}
        </section>`).join('')}
      </section>`).join('')}</article>`;
    const expandRelease = release => {
      const toggle = navigation.querySelector(`.release-toggle[aria-controls="${releaseId(release)}-subheadings"]`);
      const list = document.getElementById(`${releaseId(release)}-subheadings`);
      if (!toggle || !list || toggle.getAttribute('aria-expanded') === 'true') return;
      toggle.setAttribute('aria-expanded','true');
      toggle.setAttribute('aria-label',toggle.getAttribute('aria-label').replace('Expand','Collapse'));
      list.hidden = false;
    };
    const updateCurrentRelease = hash => {
      const release = releases.find(item => hash === `#${releaseId(item)}` || hash.startsWith(`#${releaseId(item)}-`));
      if (!release) return;
      navigation.querySelectorAll('.release-link').forEach(link => {
        if (link.getAttribute('href') === `#${releaseId(release)}`) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
      if (hash.startsWith(`#${releaseId(release)}-`)) expandRelease(release);
    };
    navigation.addEventListener('click',event => {
      const toggle = event.target.closest('.release-toggle');
      if (toggle) {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded',String(!expanded));
        toggle.setAttribute('aria-label',toggle.getAttribute('aria-label').replace(expanded ? 'Collapse' : 'Expand',expanded ? 'Expand' : 'Collapse'));
        document.getElementById(toggle.getAttribute('aria-controls')).hidden = expanded;
        return;
      }
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      navigation.querySelector('[aria-current]')?.removeAttribute('aria-current');
      link.closest('.release-navigation-item').querySelector('.release-link').setAttribute('aria-current','location');
    });
    window.addEventListener('hashchange',() => updateCurrentRelease(location.hash));
    const initialTarget = document.getElementById(location.hash.slice(1));
    if (initialTarget) {
      updateCurrentRelease(location.hash);
      initialTarget.scrollIntoView();
    }
  } catch (error) {
    navigation.replaceChildren();
    const message = document.createElement('p');
    message.className = 'release-error';
    message.setAttribute('role','alert');
    message.textContent = error.message;
    content.replaceChildren(message);
    notifyParent('lh-release-about-error');
  }
})();
