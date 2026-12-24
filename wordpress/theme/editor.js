(function ({ blocks, blockEditor, element, components }, config) {
  const { createElement: h } = element;
  const { MediaUpload, MediaUploadCheck, useBlockProps } = blockEditor;
  function Photo({ value, update }) {
    const id = Number(value) || 0;
    return h(MediaUploadCheck, {},
      h(MediaUpload, { allowedTypes: ['image'], value: id || undefined,
        onSelect: file => update(String(file.id)),
        render: ({ open }) => h('div', {},
          id ? h('p', {}, 'Fotografie din bibliotecă · ', id) :
            h('img', { alt: '', src: config.assets + value, style: { maxHeight: 125, maxWidth: '100%', display: 'block' } }),
          h(components.Button, { variant: 'secondary', onClick: open }, 'Schimbă fotografia'))
      }));
  }
  function Section({ attributes, setAttributes }) {
    const { layout, values = [] } = attributes;
    const def = config.labels[layout];
    const props = useBlockProps({ style: { background: '#fff8eb', border: '1px solid #d3d5ff', padding: 18, borderRadius: 12, color: '#112782' } });
    if (!def) return h('div', props, 'Secțiune indisponibilă');
    return h('div', props,
      h('details', {},
        h('summary', { style: { cursor: 'pointer', fontSize: 18, lineHeight: 1.4, fontWeight: 700 } },
          def.title, ' · ', values.length ? values.length + ' câmpuri' : 'automat'),
        h('p', { style:{fontSize:14} }, values.length ? 'Textele se afișează în ordinea paginii. Verifică rezultatul în previzualizare.' : 'Lista se actualizează automat din paginile publicate.'),
        ...def.fields.map(({ label, type }, i) => {
          const value = values[i] || '';
          const update = text => setAttributes({ values: values.map((v, j) => i === j ? text : v) });
          const component = value.length > 95 && type !== 'url' ? components.TextareaControl : components.TextControl;
          return h('div', { key: i, style: { margin: '14px 0' } },
            type === 'image' ? h(Photo, { value, update }) :
            h(component, { label: (i+1) + '. ' + label, value, onChange: update,
              rows: Math.min(12, Math.ceil(value.length / 65) + 1), __nextHasNoMarginBottom:true, __next40pxDefaultSize:true }));
        })));
  }
  blocks.registerBlockType('ardom/section', {
    apiVersion: 3, title: 'Secțiune ARDOM', icon: 'heart', category: 'design',
    attributes: { layout: {type:'string'}, values: {type:'array'} },
    supports: { html:false, inserter:false }, edit: Section, save: () => null,
  });
})(window.wp, window.ardomEditor);
