(async () => {
  const content = document.querySelector('#release-content');
  const navigation = document.querySelector('#release-navigation');
  const params = new URLSearchParams(location.search);
  const internal = params.get('usertype') === 'jana-admin';
  const escapeHtml = value => String(value).replace(/[&<>"']/g,char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);
  try {
    if (internal) {
      await new Promise((resolve,reject) => {
        const script = document.createElement('script');
        script.src = './internal-notes.js';
        script.onload = resolve;
        script.onerror = () => reject(new Error('Internal release notes could not be loaded. Reload the page to try again.'));
        document.head.append(script);
      });
    }
    const historical = internal ? window.lhInternalReleaseNotes : window.lhClientReleaseNotes;
    if (!historical) throw new Error('Release notes are unavailable. Reload the page to try again.');
    const releases = [
      {version:'27.1.0',audience:historical.audience,date:'Current app version',draft:true,sections:[
        {id:'overview',title:'Release Notes Pending',paragraphs:[
          'Release notes have not yet been supplied for 27.1.0. This is the current app version displayed in the prototype, not a published release announcement.',
          'The available 26.4.0 release notes are included below. New releases can be added to this archive as their notes become available.'
        ]}
      ]},
      historical
    ];
    const releaseId = release => `release-${release.version.replaceAll('.','-')}`;
    const sectionId = (release,section) => `${releaseId(release)}-${section.id}`;
    const activeRelease = releases.find(release => location.hash === `#${releaseId(release)}` || location.hash.startsWith(`#${releaseId(release)}-`)) || releases[0];
    navigation.innerHTML = releases.map(release => `<details open><summary>
      <a class="release-link" href="#${releaseId(release)}" ${release === activeRelease ? 'aria-current="location"' : ''}>${escapeHtml(release.version)}${release.draft ? ' - Draft' : ''}</a></summary>
      <ul>${release.sections.map(section => `<li><a href="#${sectionId(release,section)}">${escapeHtml(section.title)}</a></li>`).join('')}</ul></details>`).join('');
    content.innerHTML = `<article><p class="release-meta">${escapeHtml(historical.audience)} &middot; Available releases, newest first</p>
      ${releases.map(release => `<section class="release" id="${releaseId(release)}" aria-labelledby="${releaseId(release)}-title">
        <h2 id="${releaseId(release)}-title">${escapeHtml(release.version)}</h2>
        <div class="release-badges"><span class="release-badge">${escapeHtml(release.audience)}</span>${release.draft ? '<span class="release-badge">Draft / Notes pending</span>' : ''}</div>
        <p class="release-meta">${escapeHtml(release.date)}</p>
        ${release.draft ? '<div class="release-callout">27.1.0 release content is awaiting publication. No release date or feature list has been assumed.</div>' : ''}
        ${release.sections.map(section => `<section id="${sectionId(release,section)}" aria-labelledby="${sectionId(release,section)}-title">
          <h3 id="${sectionId(release,section)}-title">${escapeHtml(section.title)}</h3>
          ${(section.paragraphs || []).map(text => `<p>${escapeHtml(text)}</p>`).join('')}
          ${section.details ? `<dl class="release-details">${section.details.map(([key,value]) => `<dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd>`).join('')}</dl>` : ''}
          ${(section.groups || []).map(group => `<h4>${escapeHtml(group.title)}</h4><ul>${group.items.map(text => `<li>${escapeHtml(text)}</li>`).join('')}</ul>`).join('')}
        </section>`).join('')}
        ${release.source ? `<p class="source-note">Adapted summary of the supplied ${escapeHtml(release.audience.toLowerCase())}: ${escapeHtml(release.source)}. Historical release content; not a claim that every feature is implemented in this prototype.</p>` : ''}
      </section>`).join('')}</article>`;
    navigation.addEventListener('click',event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      navigation.querySelector('[aria-current]')?.removeAttribute('aria-current');
      link.closest('details').querySelector('.release-link').setAttribute('aria-current','location');
    });
    const initialTarget = document.getElementById(location.hash.slice(1));
    if (initialTarget) initialTarget.scrollIntoView();
  } catch (error) {
    navigation.replaceChildren();
    const message = document.createElement('p');
    message.className = 'release-error';
    message.setAttribute('role','alert');
    message.textContent = error.message;
    content.replaceChildren(message);
  }
})();
