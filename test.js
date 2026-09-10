const { config, fields, collection } = require('@keystatic/core');
try {
  const col = collection({
    label: "Patterns",
    slugField: "title",
    path: "src/content/patterns/**/article",
    format: { contentField: "content" },
    schema: { title: fields.slug({name:{label:"Title"}}), content: fields.document({label:"Content", formatting:true}) }
  });
  console.log("Success");
} catch(e) {
  console.log("Error", e.message);
}
