// Generated file. Do not edit by hand.
window.SW_DATA = {
 "topics": [
  {
   "id": 1,
   "title": "Core ideas",
   "blurb": "What the Semantic Web is for, and the building blocks every later term uses."
  },
  {
   "id": 2,
   "title": "IRIs and namespaces",
   "blurb": "Every resource gets a global name; shared names are what let data merge."
  },
  {
   "id": 3,
   "title": "XML and XML Schema",
   "blurb": "How data travels as text, and how a schema checks it."
  },
  {
   "id": 4,
   "title": "RDF and SPARQL",
   "blurb": "Everything becomes a triple, triples form a graph, and SPARQL asks questions of the graph."
  },
  {
   "id": 5,
   "title": "RDFS",
   "blurb": "Classes, hierarchies, domains and ranges, and the first real inferences."
  },
  {
   "id": 6,
   "title": "OWL basics",
   "blurb": "OWL adds logic on top of RDFS: individuals, identity and property characteristics."
  },
  {
   "id": 7,
   "title": "Restrictions and advanced OWL",
   "blurb": "Unnamed classes built from conditions."
  },
  {
   "id": 8,
   "title": "Protégé in practice",
   "blurb": "Building ontologies, running the reasoner, reading explanations, saving inferences."
  },
  {
   "id": 9,
   "title": "How reasoners work",
   "blurb": "What happens inside a reasoner, and how reasoners differ."
  },
  {
   "id": 10,
   "title": "Rules: SWRL",
   "blurb": "What OWL cannot say (arithmetic, multi-property chains), rules can."
  },
  {
   "id": 11,
   "title": "Programming: OWL API, SWRLAPI, SQWRL",
   "blurb": "The same ideas from Java: build the ontology, ask the reasoner, run rules, query results."
  },
  {
   "id": 12,
   "title": "Semantic web services",
   "blurb": "Describing a service with an ontology so machines can find, call and chain it."
  },
  {
   "id": 13,
   "title": "Related standards",
   "blurb": "Neighbouring standards worth knowing."
  }
 ],
 "terms": [
  {
   "id": 1,
   "topic": 1,
   "name": "Data",
   "slug": "data",
   "aliases": [],
   "needs": [],
   "meaning": "Raw facts with no context or meaning.",
   "example": "The bare words Nisin, Milk, Cheese."
  },
  {
   "id": 2,
   "topic": 1,
   "name": "Information",
   "slug": "information",
   "aliases": [],
   "needs": [
    1
   ],
   "meaning": "Data organised and given context, usually a statement that links two things.",
   "example": "EAN_00004 Contain Nisin. Cheese contains Nisin."
  },
  {
   "id": 3,
   "topic": 1,
   "name": "Knowledge",
   "slug": "knowledge",
   "aliases": [],
   "needs": [
    2
   ],
   "meaning": "Information connected by relationships and rules, so a machine can reason with it.",
   "example": "If Nisin may cause allergies, cheese containing Nisin may be risky for allergic people. The decision it leads to: PersonAtRisk(TC_001)."
  },
  {
   "id": 4,
   "topic": 1,
   "name": "Inference",
   "slug": "inference",
   "aliases": [],
   "needs": [
    3
   ],
   "meaning": "Producing a statement that was never written down from statements that were.",
   "example": "From TC_001 hasAllergy Lactose, TC_001 ChooseProduct EAN_00004, EAN_00004 Contain Nisin and Nisin Triggers Lactose the system concludes TC_001 Effected_Allergen Nisin and PersonAtRisk(TC_001). Nobody typed those two lines."
  },
  {
   "id": 5,
   "topic": 1,
   "name": "Document Web",
   "slug": "document-web",
   "aliases": [],
   "needs": [],
   "meaning": "The traditional Web: pages joined by unnamed hyperlinks, meaning stays in the reader's head, access is by keyword search.",
   "example": "Searching \"Nisin\" works by text matching, but \"products risky for a lactose allergy\" fails because the word lactose is not on the label."
  },
  {
   "id": 6,
   "topic": 1,
   "name": "Semantic Web (Data Web)",
   "slug": "semantic-web-data-web",
   "aliases": [
    "Semantic Web",
    "Data Web"
   ],
   "needs": [
    5,
    3
   ],
   "meaning": "An extension of the Web where information carries meaning machines can process: resources and named relations instead of pages and hyperlinks (Berners-Lee, Hendler and Lassila, 2001).",
   "example": "The link is a relation with a defined meaning (Triggers), so the system can say Eti Chocolate is risky for a lactose-allergic user because Nisin Triggers Lactose."
  },
  {
   "id": 7,
   "topic": 1,
   "name": "Machine-readable",
   "slug": "machine-readable",
   "aliases": [],
   "needs": [],
   "meaning": "A machine can parse the syntax and see the fields, but does not know what they mean or how they relate.",
   "example": "{\"additive\":\"Nisin\"} in JSON, CSV or XML."
  },
  {
   "id": 8,
   "topic": 1,
   "name": "Machine-understandable",
   "slug": "machine-understandable",
   "aliases": [],
   "needs": [
    7
   ],
   "meaning": "Data in a model with formal semantics (RDF, OWL), so a machine can infer types, restrictions and conclusions.",
   "example": "Nisin Triggers Lactose ."
  },
  {
   "id": 9,
   "topic": 1,
   "name": "Ontology",
   "slug": "ontology",
   "aliases": [],
   "needs": [
    8,
    3
   ],
   "meaning": "A formal, explicit and shared model of a domain: what exists, how things relate, what we know about them (Gruber).",
   "example": "Formal: Adult ⊑ Person, read \"every Adult is a Person\". Shared: Allergen means the same thing to every application that uses the ontology."
  },
  {
   "id": 10,
   "topic": 1,
   "name": "Class",
   "slug": "class",
   "aliases": [],
   "needs": [
    9
   ],
   "meaning": "A set of individuals; a category.",
   "example": "Person, Product, FoodAdditives, Allergy. University example: Student, Course, Instructor."
  },
  {
   "id": 11,
   "topic": 1,
   "name": "Individual",
   "slug": "individual",
   "aliases": [],
   "needs": [
    10
   ],
   "meaning": "One concrete object; a member of classes.",
   "example": "TC_001, EAN_00004, Nisin, Lactose. University example: SW501, Ali."
  },
  {
   "id": 12,
   "topic": 1,
   "name": "Property",
   "slug": "property",
   "aliases": [],
   "needs": [
    11
   ],
   "meaning": "A named relation. An object property links two individuals; a datatype (data) property links an individual to a value.",
   "example": "Object: Contain, Triggers, hasAllergy, ChooseProduct. Data: hasAge, hasWeight, hasHeight, hasBMI, hasName."
  },
  {
   "id": 13,
   "topic": 1,
   "name": "Axiom",
   "slug": "axiom",
   "aliases": [],
   "needs": [
    10,
    12
   ],
   "meaning": "A statement taken to be true; the unit an ontology is made of.",
   "example": "Adult ⊑ Person; the disjointness of the four top classes. University: Student ⊓ Instructor = ∅."
  },
  {
   "id": 14,
   "topic": 1,
   "name": "Term list",
   "slug": "term-list",
   "aliases": [],
   "needs": [],
   "meaning": "Names only, no structure.",
   "example": "A list of additive names: nisin, lactose, and so on."
  },
  {
   "id": 15,
   "topic": 1,
   "name": "Taxonomy",
   "slug": "taxonomy",
   "aliases": [],
   "needs": [
    14
   ],
   "meaning": "Names arranged in a sub/super hierarchy.",
   "example": "Additive → preservative → Nisin."
  },
  {
   "id": 16,
   "topic": 1,
   "name": "Thesaurus",
   "slug": "thesaurus",
   "aliases": [],
   "needs": [
    15
   ],
   "meaning": "A taxonomy plus synonyms and related terms.",
   "example": "Casein ≈ milk protein."
  },
  {
   "id": 17,
   "topic": 1,
   "name": "Semantic spectrum",
   "slug": "semantic-spectrum",
   "aliases": [],
   "needs": [
    16,
    9
   ],
   "meaning": "The scale of growing meaning: term list → taxonomy → thesaurus → ontology (restrictions, logic, inference).",
   "example": "Top of the scale: \"A product containing Nisin is risky for someone with a lactose allergy.\""
  },
  {
   "id": 18,
   "topic": 1,
   "name": "Knowledge representation",
   "slug": "knowledge-representation",
   "aliases": [],
   "needs": [
    9
   ],
   "meaning": "Ways of writing knowledge for machines: relational tables, concept maps, frames, description logic, rules.",
   "example": "Comparison: tables are fast but cannot infer; concept maps have no formal semantics; a common approach models structure in OWL and computation and chaining in SWRL."
  },
  {
   "id": 19,
   "topic": 1,
   "name": "Description logic (DL)",
   "slug": "description-logic-dl",
   "aliases": [
    "Description logic",
    "DL"
   ],
   "needs": [
    18,
    13
   ],
   "meaning": "The family of logics under OWL: classes, properties and individuals with exact meaning, kept weak enough that reasoning stays decidable.",
   "example": "Adult ⊑ Person and Student ⊓ Instructor = ∅ are DL axioms. Limit: no arithmetic."
  },
  {
   "id": 20,
   "topic": 1,
   "name": "Decidability",
   "slug": "decidability",
   "aliases": [],
   "needs": [
    19
   ],
   "meaning": "A guarantee that the reasoner always answers in finite time.",
   "example": "Staying inside description logic is a design choice: reasoners such as HermiT and Pellet only guarantee an answer for ontologies that keep to its limits."
  },
  {
   "id": 21,
   "topic": 1,
   "name": "Semantic Web stack (layer cake)",
   "slug": "semantic-web-stack-layer-cake",
   "aliases": [
    "Semantic Web stack",
    "layer cake"
   ],
   "needs": [
    6
   ],
   "meaning": "The map of layers, each resting on the one below: IRI + Unicode → syntax (XML, Turtle, JSON-LD) → RDF → RDFS → OWL → rules (SWRL, RIF) and queries (SPARQL, SQWRL) → unifying logic and reasoner → proof → trust. Every topic in this dictionary is one of these layers.",
   "example": "Project map: IRI http://example.org/AllergyOntology#; XML = ALLERGY_FINDER.owl in RDF/XML; RDF/RDFS = triples, subClassOf, domain/range; OWL = classes, disjointness, restrictions; rules = S1 to S7; queries = SQWRL."
  },
  {
   "id": 22,
   "topic": 1,
   "name": "Proof (layer)",
   "slug": "proof-layer",
   "aliases": [
    "Proof",
    "layer"
   ],
   "needs": [
    4,
    21
   ],
   "meaning": "Being able to show how a conclusion was reached. Compulsory in health and food.",
   "example": "\"TC_001 is at risk, because of S6 + S7.\" The service report's rules field lists S3_LactoseNisin, S6_GenericAllergen, S7_RiskClass."
  },
  {
   "id": 23,
   "topic": 1,
   "name": "Trust (layer)",
   "slug": "trust-layer",
   "aliases": [
    "Trust",
    "layer"
   ],
   "needs": [
    22
   ],
   "meaning": "Whether a data source can be relied on: signatures, provenance, policy.",
   "example": "\"Which source reported this risk?\" answered by named graphs for the market, health and patient sources."
  },
  {
   "id": 24,
   "topic": 2,
   "name": "Resource",
   "slug": "resource",
   "aliases": [],
   "needs": [
    11,
    10,
    12
   ],
   "meaning": "Anything we want to say something about: a person, product, additive, class or property.",
   "example": "TC_001, EAN_00004, Nisin, Lactose, Person, Contain."
  },
  {
   "id": 25,
   "topic": 2,
   "name": "Unicode",
   "slug": "unicode",
   "aliases": [],
   "needs": [],
   "meaning": "The character standard at the base of the stack, so labels can be in any script.",
   "example": "Labels may be Turkish (\"Soya lesitini\"), while local names stay ASCII (Soy_Lecitin)."
  },
  {
   "id": 26,
   "topic": 2,
   "name": "IRI",
   "slug": "iri",
   "aliases": [],
   "needs": [
    24,
    25
   ],
   "meaning": "Internationalized Resource Identifier: a global, unique name for a resource. It does not have to be an address you can open. Two sources that use the same IRI merge by themselves.",
   "example": "http://example.org/AllergyOntology#Nisin"
  },
  {
   "id": 27,
   "topic": 2,
   "name": "URI / URL",
   "slug": "uri-url",
   "aliases": [
    "URI",
    "URL"
   ],
   "needs": [
    26
   ],
   "meaning": "URI is the ASCII-only form of identifier; a URL is an identifier that is also a location you can fetch. An IRI need not be a URL.",
   "example": "http://example.org/AllergyOntology names the ontology; it is an identifier, not a page you must be able to open."
  },
  {
   "id": 28,
   "topic": 2,
   "name": "Namespace",
   "slug": "namespace",
   "aliases": [],
   "needs": [
    26
   ],
   "meaning": "A shared IRI start that groups the names of one vocabulary.",
   "example": "Namespace http://example.org/AllergyOntology# (with #). A missing # in Java's NS constant makes every IRI wrong with no error."
  },
  {
   "id": 29,
   "topic": 2,
   "name": "Local name",
   "slug": "local-name",
   "aliases": [],
   "needs": [
    28
   ],
   "meaning": "The part of an IRI after the namespace; meaningful only inside that namespace.",
   "example": "Nisin in ...AllergyOntology#Nisin."
  },
  {
   "id": 30,
   "topic": 2,
   "name": "Prefix",
   "slug": "prefix",
   "aliases": [],
   "needs": [
    28
   ],
   "meaning": "A short alias for a namespace, written prefix:localname. The IRI carries the meaning, not the prefix.",
   "example": "@prefix : `<http://example.org/AllergyOntology#>` . The OWL header declares rdf:, rdfs:, owl:, xsd:, swrl:."
  },
  {
   "id": 31,
   "topic": 2,
   "name": "Ontology IRI / Version IRI",
   "slug": "ontology-iri-version-iri",
   "aliases": [
    "Ontology IRI",
    "Version IRI"
   ],
   "needs": [
    26,
    9
   ],
   "meaning": "The name of the ontology document itself (no #), plus an optional version name. Fix it at the start: changing it later moves every name and breaks the rules.",
   "example": "Ontology IRI http://example.org/AllergyOntology; Version IRI http://example.org/AllergyOntology/1.1."
  },
  {
   "id": 32,
   "topic": 3,
   "name": "XML",
   "slug": "xml",
   "aliases": [],
   "needs": [
    7
   ],
   "meaning": "A text format that marks data up with tags. No fixed tag set; it carries structure, not meaning.",
   "example": "`<product ean=\"EAN_00004\"><name>`Eti Chocolate`</name><additives><additive>`Nisin`</additive></additives></product>`"
  },
  {
   "id": 33,
   "topic": 3,
   "name": "Element",
   "slug": "element",
   "aliases": [],
   "needs": [
    32
   ],
   "meaning": "A tagged unit: start tag, content, end tag.",
   "example": "`<name>`Dardanel Ton`</name>`"
  },
  {
   "id": 34,
   "topic": 3,
   "name": "Attribute",
   "slug": "attribute",
   "aliases": [],
   "needs": [
    33
   ],
   "meaning": "A name=\"value\" pair in a start tag. Cannot repeat or hold structure. Rule of thumb: identity and metadata as attributes, field data as elements.",
   "example": "ean=\"EAN_00003\", unit=\"kg\". A person can have several allergies, so allergy must be an element."
  },
  {
   "id": 35,
   "topic": 3,
   "name": "Root element",
   "slug": "root-element",
   "aliases": [],
   "needs": [
    33
   ],
   "meaning": "The single outermost element.",
   "example": "`<products count=\"4\">`"
  },
  {
   "id": 36,
   "topic": 3,
   "name": "Prolog (XML declaration)",
   "slug": "prolog-xml-declaration",
   "aliases": [
    "Prolog",
    "XML declaration"
   ],
   "needs": [
    32
   ],
   "meaning": "The first line, stating version and encoding.",
   "example": "`<?xml version=\"1.0\" encoding=\"UTF-8\"?>`"
  },
  {
   "id": 37,
   "topic": 3,
   "name": "Comment",
   "slug": "comment",
   "aliases": [],
   "needs": [
    32
   ],
   "meaning": "Text the parser ignores.",
   "example": "`<!-- Product catalogue of the allergy project -->`"
  },
  {
   "id": 38,
   "topic": 3,
   "name": "PCDATA (text content)",
   "slug": "pcdata-text-content",
   "aliases": [
    "PCDATA",
    "text content"
   ],
   "needs": [
    33
   ],
   "meaning": "Parsed character data: the text inside an element.",
   "example": "\"Dardanel Ton\" inside `<name>`."
  },
  {
   "id": 39,
   "topic": 3,
   "name": "Empty element",
   "slug": "empty-element",
   "aliases": [],
   "needs": [
    33
   ],
   "meaning": "An element with no content, closed in one tag.",
   "example": "`<additive ref=\"Casein\"/>`"
  },
  {
   "id": 40,
   "topic": 3,
   "name": "Well-formed",
   "slug": "well-formed",
   "aliases": [],
   "needs": [
    35,
    34
   ],
   "meaning": "Follows XML's syntax rules: one root, every tag closed, correct nesting, case-sensitive names, quoted attribute values. No parser reads anything less.",
   "example": "Broken: `<product ean=EAN_00004>` (no quotes); `<Name>`Eti`</name>` (case mismatch); `</additives></additive>` (wrong nesting)."
  },
  {
   "id": 41,
   "topic": 3,
   "name": "Entity reference",
   "slug": "entity-reference",
   "aliases": [],
   "needs": [
    32
   ],
   "meaning": "An escape code for a special character: `&lt;` `&gt;` `&amp;` `&quot;` `&apos;`.",
   "example": "`<ingredients>Contains milk &amp; cocoa</ingredients>`"
  },
  {
   "id": 42,
   "topic": 3,
   "name": "CDATA section",
   "slug": "cdata-section",
   "aliases": [],
   "needs": [
    32
   ],
   "meaning": "A block the parser leaves uninterpreted, so `<` and `&` can appear raw.",
   "example": "`<label><![CDATA[ E322 (soya lesitini) < 0.5% ]]></label>`"
  },
  {
   "id": 43,
   "topic": 3,
   "name": "Encoding (UTF-8, BOM)",
   "slug": "encoding-utf-8-bom",
   "aliases": [
    "Encoding",
    "UTF-8",
    "BOM"
   ],
   "needs": [
    25,
    36
   ],
   "meaning": "How characters become bytes. Declared and actual encoding must match; a BOM before the prolog breaks parsing.",
   "example": "UTF-8 with BOM gives \"Content is not allowed in prolog\"; Ülker turns into garbage when saved as ISO-8859-9."
  },
  {
   "id": 44,
   "topic": 3,
   "name": "XML namespace / default namespace",
   "slug": "xml-namespace-default-namespace",
   "aliases": [
    "XML namespace",
    "default namespace"
   ],
   "needs": [
    28,
    30,
    33
   ],
   "meaning": "xmlns:prefix=\"IRI\" declares a prefix; xmlns=\"IRI\" without a prefix sets the default for unprefixed names.",
   "example": "xmlns:cat=\"http://example.org/catalog#\" and xmlns:med=\"http://example.org/medical#\" in one document; the OWL file's xmlns=\"http://example.org/AllergyOntology#\"."
  },
  {
   "id": 45,
   "topic": 3,
   "name": "Tree model",
   "slug": "tree-model",
   "aliases": [],
   "needs": [
    33
   ],
   "meaning": "An XML document is a tree: every node has exactly one parent, and links to other documents are just text.",
   "example": "products → product @ean=EAN_00003 → additive @ref=Casein. The tree cannot say which allergy Casein triggers."
  },
  {
   "id": 46,
   "topic": 3,
   "name": "XPath",
   "slug": "xpath",
   "aliases": [],
   "needs": [
    45
   ],
   "meaning": "A path language for selecting parts of an XML tree.",
   "example": "//product[additive/@ref='Nisin']/name gives the names of products containing Nisin; //person[age>=18]/name gives adults. XPath finds only what is written, so \"who is at risk\" is out of reach."
  },
  {
   "id": 47,
   "topic": 3,
   "name": "Schema",
   "slug": "schema",
   "aliases": [],
   "needs": [
    32
   ],
   "meaning": "A document stating which elements, attributes and values are allowed.",
   "example": "allergy.xsd for products.xml."
  },
  {
   "id": 48,
   "topic": 3,
   "name": "Valid",
   "slug": "valid",
   "aliases": [],
   "needs": [
    40,
    47
   ],
   "meaning": "Well-formed and also conforming to its schema.",
   "example": "age=\"abc\" is well-formed but not valid (int expected)."
  },
  {
   "id": 49,
   "topic": 3,
   "name": "DTD",
   "slug": "dtd",
   "aliases": [],
   "needs": [
    47
   ],
   "meaning": "The old schema language: no datatypes, no namespaces, no ranges or patterns, and not itself XML.",
   "example": "`<!ELEMENT product (name, additive*)>` and `<!ATTLIST product ean ID #REQUIRED>`; age could still be \"abc\"."
  },
  {
   "id": 50,
   "topic": 3,
   "name": "XSD (XML Schema)",
   "slug": "xsd-xml-schema",
   "aliases": [
    "XSD",
    "XML Schema"
   ],
   "needs": [
    47,
    44
   ],
   "meaning": "The W3C schema language, written in XML, with datatypes and constraints.",
   "example": "`<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" ...>`"
  },
  {
   "id": 51,
   "topic": 3,
   "name": "targetNamespace",
   "slug": "targetnamespace",
   "aliases": [],
   "needs": [
    50
   ],
   "meaning": "The namespace the schema defines; documents must use the same one.",
   "example": "targetNamespace=\"http://example.org/allergy/catalog\""
  },
  {
   "id": 52,
   "topic": 3,
   "name": "XSD built-in datatype",
   "slug": "xsd-built-in-datatype",
   "aliases": [],
   "needs": [
    50
   ],
   "meaning": "Standard value types, shared by XML and OWL.",
   "example": "xs:string \"Eti Chocolate\", xs:int 38, xs:double 67.5, xs:boolean true, xs:date 2026-09-08. OWL reuses them: rdfs:range xsd:double."
  },
  {
   "id": 53,
   "topic": 3,
   "name": "xs:ID / xs:IDREF",
   "slug": "xs-id-xs-idref",
   "aliases": [
    "xs:ID",
    "ID",
    "xs:IDREF",
    "IDREF"
   ],
   "needs": [
    52
   ],
   "meaning": "A unique identifier and a reference to one.",
   "example": "Barcode EAN_00004 as ID; an additive's ref as IDREF."
  },
  {
   "id": 54,
   "topic": 3,
   "name": "simpleType",
   "slug": "simpletype",
   "aliases": [],
   "needs": [
    52
   ],
   "meaning": "A user-defined value type made by restricting a built-in one.",
   "example": "AgeType based on xs:int."
  },
  {
   "id": 55,
   "topic": 3,
   "name": "Facet",
   "slug": "facet",
   "aliases": [],
   "needs": [
    54
   ],
   "meaning": "A constraint inside a simpleType: minInclusive, maxInclusive, minExclusive, maxExclusive, length, pattern, enumeration, fractionDigits.",
   "example": "AgeType: minInclusive 0, maxInclusive 120. WeightType: minExclusive 0, maxInclusive 400."
  },
  {
   "id": 56,
   "topic": 3,
   "name": "Pattern facet",
   "slug": "pattern-facet",
   "aliases": [],
   "needs": [
    55
   ],
   "meaning": "A regular expression the value must match.",
   "example": "EanType EAN_[0-9]{5}: EAN_00004 valid; EAN_4 and ean_00004 rejected. TcType TC_[0-9]{3}."
  },
  {
   "id": 57,
   "topic": 3,
   "name": "Enumeration facet",
   "slug": "enumeration-facet",
   "aliases": [],
   "needs": [
    55
   ],
   "meaning": "A closed list of allowed values.",
   "example": "AllergyType: Lactose, Gluten, Egg, Fish. Anything else is an error."
  },
  {
   "id": 58,
   "topic": 3,
   "name": "complexType",
   "slug": "complextype",
   "aliases": [],
   "needs": [
    34,
    54
   ],
   "meaning": "A type for elements that hold other elements or attributes.",
   "example": "ProductType: name, then additives, plus a required ean attribute of EanType."
  },
  {
   "id": 59,
   "topic": 3,
   "name": "sequence / choice / all / group",
   "slug": "sequence-choice-all-group",
   "aliases": [
    "sequence",
    "choice",
    "all",
    "group"
   ],
   "needs": [
    58
   ],
   "meaning": "sequence: all, in order. choice: exactly one. all: all, any order. group: a reusable block.",
   "example": "sequence: name then additive list; choice: ean or internalCode; all: weight, height, age; group: the measurement block. The order error \"'name' expected\" appears only with sequence."
  },
  {
   "id": 60,
   "topic": 3,
   "name": "Occurrence constraints (minOccurs, maxOccurs, use)",
   "slug": "occurrence-constraints-minoccurs-maxoccurs-use",
   "aliases": [
    "Occurrence constraints",
    "minOccurs",
    "maxOccurs",
    "use"
   ],
   "needs": [
    58
   ],
   "meaning": "How often an element may appear, and whether an attribute is required.",
   "example": "additive minOccurs=\"0\" maxOccurs=\"unbounded\": a product with no declared additive is still valid. ean use=\"required\"."
  },
  {
   "id": 61,
   "topic": 3,
   "name": "key / keyref",
   "slug": "key-keyref",
   "aliases": [
    "key",
    "keyref"
   ],
   "needs": [
    50,
    46
   ],
   "meaning": "Referential integrity: key values must be unique; keyref values must match an existing key.",
   "example": "additiveKey on additives/additive/@id and additiveRef on products/product/additive/@ref catch the typo ref=\"Nisiin\"."
  },
  {
   "id": 62,
   "topic": 3,
   "name": "Validation error (`cvc-*`)",
   "slug": "validation-error-cvc",
   "aliases": [
    "Validation error",
    "`cvc-*`"
   ],
   "needs": [
    48
   ],
   "meaning": "Validators name the broken rule with a cvc- code.",
   "example": "cvc-pattern-valid: 'EAN_4' is not facet-valid with respect to pattern 'EAN_[0-9]{5}'. cvc-complex-type.4: Attribute 'ean' must appear on element 'product'."
  },
  {
   "id": 63,
   "topic": 3,
   "name": "Schema validation in Java",
   "slug": "schema-validation-in-java",
   "aliases": [],
   "needs": [
    50
   ],
   "meaning": "javax.xml.validation: SchemaFactory → Schema → Validator.validate().",
   "example": "Validate.java prints \"products.xml VALID\" or the error."
  },
  {
   "id": 64,
   "topic": 3,
   "name": "DOM",
   "slug": "dom",
   "aliases": [],
   "needs": [
    45
   ],
   "meaning": "Parser that loads the whole document as a tree in memory: random access, high memory.",
   "example": "Reading products.xml prints EAN_00004 Contain Nisin and the rest, already in triple form."
  },
  {
   "id": 65,
   "topic": 3,
   "name": "SAX",
   "slug": "sax",
   "aliases": [],
   "needs": [
    32
   ],
   "meaning": "Event-based single-pass parser: almost no memory, but no going back.",
   "example": "Scanning a 500 MB market_dump.xml with constant memory."
  },
  {
   "id": 66,
   "topic": 3,
   "name": "StAX",
   "slug": "stax",
   "aliases": [],
   "needs": [
    32
   ],
   "meaning": "Pull-based streaming parser: low memory, can stop early.",
   "example": "Partial reading with early exit."
  },
  {
   "id": 67,
   "topic": 3,
   "name": "JAXB",
   "slug": "jaxb",
   "aliases": [],
   "needs": [
    32
   ],
   "meaning": "Maps XML to Java objects and back.",
   "example": "Binding to Product and Person classes."
  },
  {
   "id": 68,
   "topic": 3,
   "name": "XQuery",
   "slug": "xquery",
   "aliases": [],
   "needs": [
    46
   ],
   "meaning": "Query language over XML that can join documents and build new XML.",
   "example": "The risk report joining persons.xml, products.xml and additives.xml gives `<risk tc=\"TC_001\" ean=\"EAN_00004\" additive=\"Nisin\"/>`. Later one SWRL rule (S6) does the same."
  },
  {
   "id": 69,
   "topic": 3,
   "name": "XSLT",
   "slug": "xslt",
   "aliases": [],
   "needs": [
    46
   ],
   "meaning": "Language for transforming XML into other XML or text.",
   "example": "A template that turns `<product>` into `<owl:NamedIndividual rdf:about=\"#EAN_00004\">` with Contain rdf:resource lines."
  },
  {
   "id": 70,
   "topic": 4,
   "name": "RDF",
   "slug": "rdf",
   "aliases": [],
   "needs": [
    24,
    26
   ],
   "meaning": "Resource Description Framework: a data model that states relations between resources as triples. A model, not a syntax. As a graph it has no order and no duplicates, and merging is free.",
   "example": "The allergy data rebuilt as a graph instead of an XML tree."
  },
  {
   "id": 71,
   "topic": 4,
   "name": "Triple (statement)",
   "slug": "triple-statement",
   "aliases": [
    "Triple",
    "statement"
   ],
   "needs": [
    70
   ],
   "meaning": "One fact made of subject, predicate and object.",
   "example": ":EAN_00004 :Contain :Nisin ."
  },
  {
   "id": 72,
   "topic": 4,
   "name": "Subject",
   "slug": "subject",
   "aliases": [],
   "needs": [
    71
   ],
   "meaning": "What the triple is about: an IRI or a blank node.",
   "example": ":EAN_00004"
  },
  {
   "id": 73,
   "topic": 4,
   "name": "Predicate",
   "slug": "predicate",
   "aliases": [],
   "needs": [
    71
   ],
   "meaning": "The relation: always an IRI.",
   "example": ":Contain"
  },
  {
   "id": 74,
   "topic": 4,
   "name": "Object",
   "slug": "object",
   "aliases": [],
   "needs": [
    71
   ],
   "meaning": "The value: an IRI, a blank node or a literal.",
   "example": ":Nisin or \"Eti Chocolate\""
  },
  {
   "id": 75,
   "topic": 4,
   "name": "Literal",
   "slug": "literal",
   "aliases": [],
   "needs": [
    74
   ],
   "meaning": "A data value. It can never be a subject.",
   "example": "\"67.5\"^^xsd:double"
  },
  {
   "id": 76,
   "topic": 4,
   "name": "Typed literal (datatype)",
   "slug": "typed-literal-datatype",
   "aliases": [
    "Typed literal",
    "datatype"
   ],
   "needs": [
    75,
    52
   ],
   "meaning": "A literal tagged with its XSD type. Untyped, it is a string, and numeric rules silently do nothing.",
   "example": "\"38\"^^xsd:int works in rule S5; plain \"38\" is a string and S5 produces nothing. The most frequently lost mark."
  },
  {
   "id": 77,
   "topic": 4,
   "name": "Language tag",
   "slug": "language-tag",
   "aliases": [],
   "needs": [
    75
   ],
   "meaning": "Marks the language of a string.",
   "example": "\"Riskli Kisi\"@tr, \"Person At Risk\"@en"
  },
  {
   "id": 78,
   "topic": 4,
   "name": "Blank node",
   "slug": "blank-node",
   "aliases": [],
   "needs": [
    72,
    74
   ],
   "meaning": "A node with no global name, local to one file. Cannot be referenced from outside or matched on merge. OWL restrictions are written as blank nodes.",
   "example": ":EAN_00004 :hasIngredient [ :additive :Nisin ; :amountMg \"12.5\"^^xsd:double ] ."
  },
  {
   "id": 79,
   "topic": 4,
   "name": "rdf:type (written a)",
   "slug": "rdf-type-written-a",
   "aliases": [
    "rdf:type",
    "type"
   ],
   "needs": [
    71,
    10,
    11
   ],
   "meaning": "States that a resource is a member of a class.",
   "example": ":Nisin a :FoodAdditives ."
  },
  {
   "id": 80,
   "topic": 4,
   "name": "RDF graph",
   "slug": "rdf-graph",
   "aliases": [],
   "needs": [
    71
   ],
   "meaning": "Triples joined through shared nodes; following the paths produces new knowledge.",
   "example": "TC_001 hasAllergy Lactose; TC_001 ChooseProduct EAN_00004; EAN_00004 Contain Nisin; Nisin Triggers Lactose. Lactose is reached by two paths: that shared node is what makes the risk inferable."
  },
  {
   "id": 81,
   "topic": 4,
   "name": "Graph merging",
   "slug": "graph-merging",
   "aliases": [],
   "needs": [
    80,
    26
   ],
   "meaning": "Two graphs using the same IRIs combine automatically: no mapping table, no ETL, no JOIN.",
   "example": "Supermarket: :EAN_00004 :Contain :Nisin . Health source: :Nisin :Triggers :Lactose ."
  },
  {
   "id": 82,
   "topic": 4,
   "name": "Open World Assumption (OWA)",
   "slug": "open-world-assumption-owa",
   "aliases": [
    "Open World Assumption",
    "OWA"
   ],
   "needs": [
    71
   ],
   "meaning": "What is not stated is unknown, not false.",
   "example": "EAN_00001 Contain Alginic_Acid does not mean it contains only Alginic_Acid. Ascorbic_Acid has no Triggers triple: unknown, not \"triggers nothing\"."
  },
  {
   "id": 83,
   "topic": 4,
   "name": "Closed World Assumption (CWA)",
   "slug": "closed-world-assumption-cwa",
   "aliases": [
    "Closed World Assumption",
    "CWA"
   ],
   "needs": [
    82
   ],
   "meaning": "What is not stated is false. Databases and XSD validation work this way; OWL does not, though a query can (SQWRL set difference).",
   "example": "XSD enumeration rejects any allergy outside Lactose, Gluten, Egg, Fish. In XML a missing triggers value is just a gap; in OWL it means unknown."
  },
  {
   "id": 84,
   "topic": 4,
   "name": "Serialisation",
   "slug": "serialisation",
   "aliases": [],
   "needs": [
    80
   ],
   "meaning": "A concrete text syntax for writing a graph. One graph, many serialisations.",
   "example": "The same triple in Turtle, N-Triples and RDF/XML."
  },
  {
   "id": 85,
   "topic": 4,
   "name": "Turtle",
   "slug": "turtle",
   "aliases": [],
   "needs": [
    84,
    30
   ],
   "meaning": "Compact readable RDF syntax. ; continues the same subject, , continues the same predicate.",
   "example": ":EAN_00004 a :Product ; :Contain :Nisin , :Soy_Lecitin ."
  },
  {
   "id": 86,
   "topic": 4,
   "name": "N-Triples",
   "slug": "n-triples",
   "aliases": [],
   "needs": [
    84
   ],
   "meaning": "One full triple per line, full IRIs, no prefixes.",
   "example": "`<http://example.org/AllergyOntology#Nisin>` `<...#Triggers>` `<...#Lactose>` ."
  },
  {
   "id": 87,
   "topic": 4,
   "name": "RDF/XML",
   "slug": "rdf-xml",
   "aliases": [],
   "needs": [
    84,
    44
   ],
   "meaning": "RDF written as XML. rdf:about = subject IRI, rdf:resource = object IRI, rdf:datatype = typed literal. The project's file format.",
   "example": "`<owl:NamedIndividual rdf:about=\"#TC_001\">` `<hasAllergy rdf:resource=\"#Lactose\"/>` `<hasAge rdf:datatype=\"&xsd;int\">`38`</hasAge>`"
  },
  {
   "id": 88,
   "topic": 4,
   "name": "JSON-LD",
   "slug": "json-ld",
   "aliases": [],
   "needs": [
    84
   ],
   "meaning": "RDF written as JSON.",
   "example": "On the syntax layer of the stack; Hydra + JSON-LD named as the common modern route for services."
  },
  {
   "id": 89,
   "topic": 4,
   "name": "Named graph / N-Quads",
   "slug": "named-graph-n-quads",
   "aliases": [
    "Named graph",
    "N-Quads"
   ],
   "needs": [
    80
   ],
   "meaning": "A fourth element naming the graph (source) a triple belongs to.",
   "example": ":Nisin :Triggers :Lactose `<http://example.org/graph/health>` ."
  },
  {
   "id": 90,
   "topic": 4,
   "name": "Provenance",
   "slug": "provenance",
   "aliases": [],
   "needs": [
    89
   ],
   "meaning": "Where a piece of knowledge came from.",
   "example": "\"Which source reported this risk?\": market, health or patient graph."
  },
  {
   "id": 91,
   "topic": 4,
   "name": "SPARQL",
   "slug": "sparql",
   "aliases": [],
   "needs": [
    80
   ],
   "meaning": "The W3C query language for RDF graphs.",
   "example": "SELECT ?u ?f WHERE { ?u :Contain ?f . ?f :Triggers :Lactose . }"
  },
  {
   "id": 92,
   "topic": 4,
   "name": "Graph pattern and variable",
   "slug": "graph-pattern-and-variable",
   "aliases": [],
   "needs": [
    91
   ],
   "meaning": "The WHERE block: triples containing ?variables, matched against the graph; each match is one row.",
   "example": "?product a :Product ; :hasProductName ?name . ORDER BY ?name"
  },
  {
   "id": 93,
   "topic": 4,
   "name": "Chaining query",
   "slug": "chaining-query",
   "aliases": [],
   "needs": [
    92
   ],
   "meaning": "A pattern that joins several triples through shared variables.",
   "example": "Risky choices: ?person hasAllergy ?allergy and ChooseProduct ?product; ?product Contain ?additive; ?additive Triggers ?allergy. Rows: TC_001 EAN_00004 Nisin Lactose; TC_003 EAN_00003 Sodium_Ascorbite Fish. It is the body of rule S6."
  },
  {
   "id": 94,
   "topic": 4,
   "name": "FILTER",
   "slug": "filter",
   "aliases": [],
   "needs": [
    92
   ],
   "meaning": "A condition on variable values.",
   "example": "FILTER (?y >= 18) for adults."
  },
  {
   "id": 95,
   "topic": 4,
   "name": "OPTIONAL",
   "slug": "optional",
   "aliases": [],
   "needs": [
    92,
    82
   ],
   "meaning": "Keeps the row when part of the pattern is missing: the open-world-friendly way to query.",
   "example": "List additives, with their rdfs:label if they have one."
  },
  {
   "id": 96,
   "topic": 4,
   "name": "ASK",
   "slug": "ask",
   "aliases": [],
   "needs": [
    92
   ],
   "meaning": "A yes/no query.",
   "example": "ASK { :TC_001 :ChooseProduct ?u . ?u :Contain :Nisin . } → true"
  },
  {
   "id": 97,
   "topic": 4,
   "name": "CONSTRUCT",
   "slug": "construct",
   "aliases": [],
   "needs": [
    92
   ],
   "meaning": "Returns new triples as a separate graph; does not write them into the ontology.",
   "example": "CONSTRUCT { ?p :Effected_Allergen ?f } WHERE { ... }: the closest SPARQL gets to a SWRL rule. SPARQL asks, SWRL writes."
  },
  {
   "id": 98,
   "topic": 4,
   "name": "Jena / RDF4J",
   "slug": "jena-rdf4j",
   "aliases": [
    "Jena",
    "RDF4J"
   ],
   "needs": [
    70,
    91
   ],
   "meaning": "Java libraries that work at the RDF/triple level.",
   "example": "m.read(\"ALLERGY_FIXED.owl\"); m.listStatements(null, contain, null). Writing one OWL restriction in Jena takes 6 to 8 triples plus blank nodes."
  },
  {
   "id": 99,
   "topic": 5,
   "name": "RDFS (RDF Schema)",
   "slug": "rdfs-rdf-schema",
   "aliases": [
    "RDFS",
    "RDF Schema"
   ],
   "needs": [
    70,
    10
   ],
   "meaning": "Gives triples a vocabulary: class and property hierarchies, domains, ranges, and a small set of inferences.",
   "example": "RDF gives the triples; RDFS says Adult is a kind of Person."
  },
  {
   "id": 100,
   "topic": 5,
   "name": "rdfs:Class",
   "slug": "rdfs-class",
   "aliases": [
    "Class"
   ],
   "needs": [
    99
   ],
   "meaning": "Declares a class.",
   "example": ":Person a rdfs:Class ."
  },
  {
   "id": 101,
   "topic": 5,
   "name": "rdfs:subClassOf",
   "slug": "rdfs-subclassof",
   "aliases": [
    "subClassOf"
   ],
   "needs": [
    100
   ],
   "meaning": "Every member of the subclass is a member of the superclass.",
   "example": ":Adult rdfs:subClassOf :Person . Given Adult(TC_001), Person(TC_001) holds automatically."
  },
  {
   "id": 102,
   "topic": 5,
   "name": "Class hierarchy",
   "slug": "class-hierarchy",
   "aliases": [],
   "needs": [
    101
   ],
   "meaning": "The tree of classes.",
   "example": "Person ├ Adult └ PersonAtRisk"
  },
  {
   "id": 103,
   "topic": 5,
   "name": "rdf:Property",
   "slug": "rdf-property",
   "aliases": [
    "Property"
   ],
   "needs": [
    99,
    12
   ],
   "meaning": "Declares a property.",
   "example": ":Effected_Allergen a rdf:Property ."
  },
  {
   "id": 104,
   "topic": 5,
   "name": "rdfs:subPropertyOf",
   "slug": "rdfs-subpropertyof",
   "aliases": [
    "subPropertyOf"
   ],
   "needs": [
    103
   ],
   "meaning": "Every pair linked by the sub-property is also linked by the super-property.",
   "example": ":Fish_Allergen rdfs:subPropertyOf :Effected_Allergen . S1 writes TC_003 Fish_Allergen Sodium_Ascorbite, so TC_003 Effected_Allergen Sodium_Ascorbite follows, and S7 only has to look at the super-property."
  },
  {
   "id": 105,
   "topic": 5,
   "name": "rdfs:domain",
   "slug": "rdfs-domain",
   "aliases": [
    "domain"
   ],
   "needs": [
    103,
    100
   ],
   "meaning": "The subject of this property is inferred to be in this class.",
   "example": ":Contain rdfs:domain :Product ."
  },
  {
   "id": 106,
   "topic": 5,
   "name": "rdfs:range",
   "slug": "rdfs-range",
   "aliases": [
    "range"
   ],
   "needs": [
    103
   ],
   "meaning": "The object of this property is inferred to be in this class or datatype.",
   "example": ":Contain rdfs:range :FoodAdditives . :hasAge rdfs:range xsd:int ."
  },
  {
   "id": 107,
   "topic": 5,
   "name": "Domain/range infer, they do not constrain",
   "slug": "domain-range-infer-they-do-not-constrain",
   "aliases": [],
   "needs": [
    105,
    106
   ],
   "meaning": "Domain and range never reject data; they add types. A mistake shows only if disjointness makes the added type impossible.",
   "example": ":TC_009 :Contain :Nisin makes TC_009 a Product (inferred). It is caught only because Person and Product are disjoint."
  },
  {
   "id": 108,
   "topic": 5,
   "name": "Entailment",
   "slug": "entailment",
   "aliases": [],
   "needs": [
    4,
    13
   ],
   "meaning": "O entails A (O ⊨ A) when A is true in every situation where O is true. Reasoners produce necessary consequences, not likely ones.",
   "example": "Adult ⊑ Person and Adult(TC_001) entail Person(TC_001)."
  },
  {
   "id": 109,
   "topic": 5,
   "name": "RDFS entailment rules",
   "slug": "rdfs-entailment-rules",
   "aliases": [],
   "needs": [
    101,
    104,
    105,
    106,
    108
   ],
   "meaning": "Four basic rules: domain → subject's type; range → object's type; subClassOf → superclass membership; subPropertyOf → super-property triple.",
   "example": "Given :EAN_00004 :Contain :Nisin, domain gives EAN_00004 a Product and range gives Nisin a FoodAdditives. None of it is in the file."
  },
  {
   "id": 110,
   "topic": 5,
   "name": "Annotation (rdfs:label, rdfs:comment)",
   "slug": "annotation-rdfs-label-rdfs-comment",
   "aliases": [
    "Annotation",
    "rdfs:label",
    "label",
    "rdfs:comment",
    "comment"
   ],
   "needs": [
    77
   ],
   "meaning": "Human-facing text on a resource. Does not affect inference.",
   "example": ":PersonAtRisk rdfs:label \"Person At Risk\"@en , \"Riskli Kisi\"@tr ; rdfs:comment \"A person whose chosen product contains an additive that triggers their allergy.\"@en ."
  },
  {
   "id": 111,
   "topic": 5,
   "name": "Limits of RDFS",
   "slug": "limits-of-rdfs",
   "aliases": [],
   "needs": [
    99
   ],
   "meaning": "RDFS cannot state disjointness, cardinality, restrictions or arithmetic, and cannot check consistency.",
   "example": "\"Person and Product must be disjoint\", \"every product contains at least one additive\", \"compute BMI\": none possible in RDFS."
  },
  {
   "id": 112,
   "topic": 6,
   "name": "OWL",
   "slug": "owl",
   "aliases": [],
   "needs": [
    111,
    19
   ],
   "meaning": "Web Ontology Language: a W3C standard based on description logic. It defines classes through conditions instead of just naming them, and keeps decidability.",
   "example": "Over RDFS it adds disjointWith, equivalentClass, restrictions, cardinality, property characteristics, sameAs/differentFrom."
  },
  {
   "id": 113,
   "topic": 6,
   "name": "Declaration",
   "slug": "declaration",
   "aliases": [],
   "needs": [
    112
   ],
   "meaning": "Stating that an entity exists and what kind it is.",
   "example": "`<owl:Class rdf:about=\"#Person\"/>`; `<owl:NamedIndividual rdf:about=\"#Nisin\">`"
  },
  {
   "id": 114,
   "topic": 6,
   "name": "owl:Thing / owl:Nothing",
   "slug": "owl-thing-owl-nothing",
   "aliases": [
    "owl:Thing",
    "Thing",
    "owl:Nothing",
    "Nothing"
   ],
   "needs": [
    10
   ],
   "meaning": "The top class (everything) and the bottom class (nothing). An individual that lands under Nothing signals a contradiction.",
   "example": "Protégé's class tree starts at owl:Thing; \"same individual in disjoint classes\" shows up as an individual under Nothing."
  },
  {
   "id": 115,
   "topic": 6,
   "name": "TBox",
   "slug": "tbox",
   "aliases": [],
   "needs": [
    13,
    10
   ],
   "meaning": "Terminology: axioms about classes.",
   "example": "Adult ⊑ Person"
  },
  {
   "id": 116,
   "topic": 6,
   "name": "RBox",
   "slug": "rbox",
   "aliases": [],
   "needs": [
    13,
    12
   ],
   "meaning": "Axioms about properties: hierarchy and characteristics.",
   "example": "Lactose_Allergen ⊑ Effected_Allergen"
  },
  {
   "id": 117,
   "topic": 6,
   "name": "ABox",
   "slug": "abox",
   "aliases": [],
   "needs": [
    13,
    11
   ],
   "meaning": "Facts about individuals: the data.",
   "example": "Product(EAN_00004)"
  },
  {
   "id": 118,
   "topic": 6,
   "name": "Asserted vs inferred",
   "slug": "asserted-vs-inferred",
   "aliases": [],
   "needs": [
    13,
    4
   ],
   "meaning": "Asserted = written in the file. Inferred = produced by a reasoner or rule engine. Protégé shows inferred items on a yellow background; reasoner inferences are not saved unless exported.",
   "example": "Yellow rows after running HermiT; RiskyProduct (inferred) under Product."
  },
  {
   "id": 119,
   "topic": 6,
   "name": "OWL Lite / DL / Full",
   "slug": "owl-lite-dl-full",
   "aliases": [
    "OWL Lite",
    "DL",
    "Full"
   ],
   "needs": [
    112,
    20
   ],
   "meaning": "OWL 1 levels. Lite: limited and fast. DL: expressive and decidable. Full: most expressive, fully RDF-compatible, undecidable.",
   "example": "The allergy project sits in OWL DL."
  },
  {
   "id": 120,
   "topic": 6,
   "name": "Punning",
   "slug": "punning",
   "aliases": [],
   "needs": [
    119,
    10,
    11
   ],
   "meaning": "Using one name as both a class and an individual. Rule of thumb: it takes you out of OWL DL, so avoid it. (Note: OWL 2 DL does allow a limited form of punning by treating the two uses separately; the advice still holds as good practice.)",
   "example": "Wrong: :Lactose a owl:Class ; a :Allergy . Right: :Allergy a owl:Class . :Lactose a :Allergy ."
  },
  {
   "id": 121,
   "topic": 6,
   "name": "OWL 2 profiles (EL, QL, RL)",
   "slug": "owl-2-profiles-el-ql-rl",
   "aliases": [
    "OWL 2 profiles",
    "EL",
    "QL",
    "RL"
   ],
   "needs": [
    119
   ],
   "meaning": "Subsets of OWL 2 that trade expressiveness for speed. EL: huge taxonomies (SNOMED CT). QL: query answering over databases. RL: runs on rule engines. OWL 2 DL: full expressiveness.",
   "example": "Project = OWL 2 DL. EL does not fit (no only, no cardinality); RL fits partly."
  },
  {
   "id": 122,
   "topic": 6,
   "name": "Manchester syntax",
   "slug": "manchester-syntax",
   "aliases": [],
   "needs": [
    112
   ],
   "meaning": "The readable OWL syntax used in Protégé.",
   "example": "Adult SubClassOf Person. RiskyProduct EquivalentTo Product and (Contain some (Triggers some Allergy))."
  },
  {
   "id": 123,
   "topic": 6,
   "name": "Functional syntax",
   "slug": "functional-syntax",
   "aliases": [],
   "needs": [
    112
   ],
   "meaning": "The OWL syntax used in the standard's text.",
   "example": "SubClassOf(:Adult :Person)"
  },
  {
   "id": 124,
   "topic": 6,
   "name": "OWL/XML",
   "slug": "owl-xml",
   "aliases": [],
   "needs": [
    112,
    32
   ],
   "meaning": "An XML syntax for OWL that can be schema-validated.",
   "example": "Listed in Protégé's Save as formats. SWRL rules sit in RDF/XML as swrl:Imp, so check none is lost when changing format."
  },
  {
   "id": 125,
   "topic": 6,
   "name": "Disjoint classes",
   "slug": "disjoint-classes",
   "aliases": [],
   "needs": [
    10,
    13
   ],
   "meaning": "No individual can belong to both classes. The guard of the model.",
   "example": "AllDisjointClasses(Person, Product, FoodAdditives, Allergy). Declare it from the start; added later, it makes all accumulated mistakes inconsistent at once."
  },
  {
   "id": 126,
   "topic": 6,
   "name": "Reasoner",
   "slug": "reasoner",
   "aliases": [],
   "needs": [
    108,
    112
   ],
   "meaning": "Software that computes what an ontology entails. Three jobs: consistency, classification, realisation.",
   "example": "HermiT, Pellet."
  },
  {
   "id": 127,
   "topic": 6,
   "name": "Consistency / inconsistency",
   "slug": "consistency-inconsistency",
   "aliases": [
    "Consistency",
    "inconsistency"
   ],
   "needs": [
    126,
    125
   ],
   "meaning": "Consistent = no contradiction. An inconsistent ontology entails everything, so every query becomes meaningless; always check this first.",
   "example": "TC_009 Type Person, TC_009 Contain Nisin, Contain Domain Product, Person DisjointWith Product: inconsistent. Also Milk → Food and Milk → NOT Food."
  },
  {
   "id": 128,
   "topic": 6,
   "name": "Classification",
   "slug": "classification",
   "aliases": [],
   "needs": [
    126,
    101
   ],
   "meaning": "Computing the full class hierarchy, including subclass links nobody wrote.",
   "example": "AllergicFood ⊑ Food and Food ⊑ Product: the hidden hierarchy comes out. RiskyProduct ⊑ Product."
  },
  {
   "id": 129,
   "topic": 6,
   "name": "Realisation",
   "slug": "realisation",
   "aliases": [],
   "needs": [
    126,
    11
   ],
   "meaning": "Computing every class each individual belongs to.",
   "example": "Milk → AllergicFood gives Milk → Food. TC_001 → Person, Adult, PersonAtRisk, LactoseIntolerantPerson."
  },
  {
   "id": 130,
   "topic": 6,
   "name": "Equivalent class",
   "slug": "equivalent-class",
   "aliases": [],
   "needs": [
    10,
    13
   ],
   "meaning": "Two class expressions with exactly the same members.",
   "example": "RiskyProduct EquivalentTo Product and (Contain some (Triggers some Allergy))."
  },
  {
   "id": 131,
   "topic": 6,
   "name": "Necessary vs necessary-and-sufficient",
   "slug": "necessary-vs-necessary-and-sufficient",
   "aliases": [],
   "needs": [
    101,
    130
   ],
   "meaning": "SubClassOf = necessary: members must meet it, but meeting it does not make you a member. EquivalentTo = necessary and sufficient: meeting it makes you a member.",
   "example": "PersonAtRisk ⊑ Person: a risky person is a person, yet no person is inferred risky. RiskyProduct ≡ ...: every product meeting it joins. PersonAtRisk is left as SubClassOf on purpose so a SWRL rule fills it and you can trace which rule did."
  },
  {
   "id": 132,
   "topic": 6,
   "name": "Defined class",
   "slug": "defined-class",
   "aliases": [],
   "needs": [
    131
   ],
   "meaning": "A class given by an EquivalentTo definition, so the reasoner fills it.",
   "example": "RiskyProduct = {EAN_00001, EAN_00002, EAN_00003, EAN_00004}. University: GraduateCourse ≡ Course and (hasCredit some int[>= 500]) makes SW501 a GraduateCourse."
  },
  {
   "id": 133,
   "topic": 6,
   "name": "Class expression",
   "slug": "class-expression",
   "aliases": [],
   "needs": [
    10
   ],
   "meaning": "A class, possibly without a name, built from others with and, or, not, restrictions or a list.",
   "example": "Person and (hasAllergy some Allergy)"
  },
  {
   "id": 134,
   "topic": 6,
   "name": "Intersection / union / complement",
   "slug": "intersection-union-complement",
   "aliases": [
    "Intersection",
    "union",
    "complement"
   ],
   "needs": [
    133,
    82
   ],
   "meaning": "and (⊓), or (⊔), not (¬). Under OWA, not holds only where absence is proved.",
   "example": "not (hasAllergy some Allergy) does not hold people with no known allergy, only those proved to have none."
  },
  {
   "id": 135,
   "topic": 6,
   "name": "Enumerated class (oneOf)",
   "slug": "enumerated-class-oneof",
   "aliases": [
    "Enumerated class",
    "oneOf"
   ],
   "needs": [
    133,
    11
   ],
   "meaning": "A class defined by listing its members; it closes the set.",
   "example": "Allergy EquivalentTo {Lactose, Egg, Fish, Gluten}. The project deliberately did not close it, so new allergies need no model change."
  },
  {
   "id": 136,
   "topic": 6,
   "name": "owl:sameAs",
   "slug": "owl-sameas",
   "aliases": [
    "sameAs"
   ],
   "needs": [
    11,
    26
   ],
   "meaning": "Two IRIs name the same individual.",
   "example": ":Nisin owl:sameAs :E234 . :Soy_Lecitin owl:sameAs :E322 . Linking E-numbers to trade names merges supermarket catalogues."
  },
  {
   "id": 137,
   "topic": 6,
   "name": "owl:differentFrom",
   "slug": "owl-differentfrom",
   "aliases": [
    "differentFrom"
   ],
   "needs": [
    11
   ],
   "meaning": "Two IRIs name different individuals.",
   "example": ":Nisin owl:differentFrom :Casein ."
  },
  {
   "id": 138,
   "topic": 6,
   "name": "No Unique Name Assumption",
   "slug": "no-unique-name-assumption",
   "aliases": [],
   "needs": [
    136,
    137
   ],
   "meaning": "OWL does not assume different names mean different things. Without differentFrom or disjointness, the reasoner says \"they may be the same\" and misses contradictions you expect.",
   "example": "One additive under its E-code and its trade name."
  },
  {
   "id": 139,
   "topic": 6,
   "name": "AllDifferent",
   "slug": "alldifferent",
   "aliases": [],
   "needs": [
    138
   ],
   "meaning": "Declares a whole set pairwise different. Needed for counting.",
   "example": "Needed so min 2 Contain can count two additives. Java: getOWLDifferentIndividualsAxiom(TC_005, TC_001)."
  },
  {
   "id": 140,
   "topic": 6,
   "name": "Property characteristics",
   "slug": "property-characteristics",
   "aliases": [],
   "needs": [
    12,
    116
   ],
   "meaning": "Logical features of a property: functional, inverse functional, transitive, symmetric, asymmetric, irreflexive.",
   "example": "Shown as tick boxes in Protégé (Functional, Transitive, Asymmetric ...)."
  },
  {
   "id": 141,
   "topic": 6,
   "name": "Functional",
   "slug": "functional",
   "aliases": [],
   "needs": [
    140,
    136
   ],
   "meaning": "At most one value per subject. Two different data values → inconsistency; two different individuals → they are inferred sameAs.",
   "example": "hasBMI functional: TC_001 hasBMI 23.92 and hasBMI 24.10 → INCONSISTENT. This makes a rule that writes two BMIs visible as an error."
  },
  {
   "id": 142,
   "topic": 6,
   "name": "Inverse functional",
   "slug": "inverse-functional",
   "aliases": [],
   "needs": [
    141
   ],
   "meaning": "The value identifies the subject.",
   "example": "hasBarcode"
  },
  {
   "id": 143,
   "topic": 6,
   "name": "Transitive",
   "slug": "transitive",
   "aliases": [],
   "needs": [
    140
   ],
   "meaning": "a→b and b→c give a→c.",
   "example": "hasIngredientPart"
  },
  {
   "id": 144,
   "topic": 6,
   "name": "Symmetric",
   "slug": "symmetric",
   "aliases": [],
   "needs": [
    140
   ],
   "meaning": "a→b gives b→a.",
   "example": "crossReactsWith"
  },
  {
   "id": 145,
   "topic": 6,
   "name": "Asymmetric",
   "slug": "asymmetric",
   "aliases": [],
   "needs": [
    140
   ],
   "meaning": "If a→b then never b→a.",
   "example": "Contain"
  },
  {
   "id": 146,
   "topic": 6,
   "name": "Irreflexive",
   "slug": "irreflexive",
   "aliases": [],
   "needs": [
    140
   ],
   "meaning": "Nothing relates to itself.",
   "example": "Triggers"
  },
  {
   "id": 147,
   "topic": 6,
   "name": "Inverse property (inverseOf)",
   "slug": "inverse-property-inverseof",
   "aliases": [
    "Inverse property",
    "inverseOf"
   ],
   "needs": [
    12
   ],
   "meaning": "A property running the other way.",
   "example": "containedIn InverseOf Contain: :Nisin :containedIn :EAN_00004 is inferred."
  },
  {
   "id": 148,
   "topic": 6,
   "name": "Property chain",
   "slug": "property-chain",
   "aliases": [],
   "needs": [
    104
   ],
   "meaning": "A super-property defined as a path through two or more properties (OWL 2).",
   "example": "mayTrigger SubPropertyChain Contain o Triggers gives :EAN_00004 :mayTrigger :Lactose without SWRL. Bringing the person's profile in still needs a rule."
  },
  {
   "id": 149,
   "topic": 7,
   "name": "Restriction",
   "slug": "restriction",
   "aliases": [],
   "needs": [
    133,
    78
   ],
   "meaning": "An anonymous class: \"things whose property P has values of a certain kind\". Attached to a named class with SubClassOf or EquivalentTo; stored as a blank node.",
   "example": "`<owl:Restriction>` onProperty Contain, someValuesFrom FoodAdditives = \"things containing at least one additive\"."
  },
  {
   "id": 150,
   "topic": 7,
   "name": "someValuesFrom (some, ∃)",
   "slug": "somevaluesfrom-some",
   "aliases": [
    "someValuesFrom",
    "some",
    "∃"
   ],
   "needs": [
    149
   ],
   "meaning": "Existential: at least one value from the class. Looks for positive evidence: the language of risk.",
   "example": "RiskyProduct EquivalentTo Product and (Contain some (Triggers some Allergy)): EAN_00004 (Nisin → Lactose) and EAN_00001 (Alginic_Acid → Gluten) qualify."
  },
  {
   "id": 151,
   "topic": 7,
   "name": "allValuesFrom (only, ∀)",
   "slug": "allvaluesfrom-only",
   "aliases": [
    "allValuesFrom",
    "only",
    "∀"
   ],
   "needs": [
    149
   ],
   "meaning": "Universal: every value, if there is any, must be in the class. True when there are no values at all.",
   "example": "VeganProduct SubClassOf Product and (Contain only PlantBasedAdditive). Trap: a product with no declared additive satisfies it too."
  },
  {
   "id": 152,
   "topic": 7,
   "name": "some vs only",
   "slug": "some-vs-only",
   "aliases": [],
   "needs": [
    150,
    151
   ],
   "meaning": "some needs at least one matching value; only forbids non-matching values but is happy with none.",
   "example": "One allergen + one neutral additive: some true, only false. Only neutral additives: both false. No additive declared: some false, only true."
  },
  {
   "id": 153,
   "topic": 7,
   "name": "hasValue (value)",
   "slug": "hasvalue-value",
   "aliases": [
    "hasValue",
    "value"
   ],
   "needs": [
    149,
    11
   ],
   "meaning": "Links to one specific individual (some links to a class). Mixing them up is the commonest cause of empty classes.",
   "example": "LactoseIntolerantPerson ≡ Person and (hasAllergy value Lactose) → TC_001, TC_002, TC_003. LactoseTrigger ≡ FoodAdditives and (Triggers value Lactose) → Nisin, Casein."
  },
  {
   "id": 154,
   "topic": 7,
   "name": "Cardinality restriction (min, max, exactly)",
   "slug": "cardinality-restriction-min-max-exactly",
   "aliases": [
    "Cardinality restriction",
    "min",
    "max",
    "exactly"
   ],
   "needs": [
    149,
    139
   ],
   "meaning": "Counts values. Counting needs the individuals to be known as different.",
   "example": "min 1 Contain: every product has an additive. max 0 Contain: additive-free product. exactly 1 hasBarcode: one barcode."
  },
  {
   "id": 155,
   "topic": 7,
   "name": "Qualified cardinality",
   "slug": "qualified-cardinality",
   "aliases": [],
   "needs": [
    154
   ],
   "meaning": "A count plus the class the values must be in (OWL 2).",
   "example": "MultiAdditiveProduct ≡ Product and (Contain min 2 FoodAdditives): EAN_00002, EAN_00003, EAN_00004 yes; EAN_00001 no (one additive)."
  },
  {
   "id": 156,
   "topic": 7,
   "name": "Closure axiom",
   "slug": "closure-axiom",
   "aliases": [],
   "needs": [
    151,
    82,
    135
   ],
   "meaning": "An only restriction listing exactly the known values, which closes the world locally. Needed for any \"safe\" claim. Add it only to fully read labels.",
   "example": "EAN_00003 Type Contain only {Casein, Sodium_Ascorbite}."
  },
  {
   "id": 157,
   "topic": 7,
   "name": "Safe-product pattern",
   "slug": "safe-product-pattern",
   "aliases": [],
   "needs": [
    156,
    134,
    153
   ],
   "meaning": "only + not + closure together let the reasoner infer safety.",
   "example": "LactoseSafeProduct ≡ Product and (Contain only (not (Triggers value Lactose))). EAN_00001 (closed) is safe; EAN_00003 is not (Casein); EAN_00004 (not closed) stays undecided."
  },
  {
   "id": 158,
   "topic": 7,
   "name": "Disjoint union",
   "slug": "disjoint-union",
   "aliases": [],
   "needs": [
    125,
    134
   ],
   "meaning": "A class equals the union of pairwise disjoint subclasses.",
   "example": "Person DisjointUnionOf Adult, Minor."
  },
  {
   "id": 159,
   "topic": 7,
   "name": "HasKey",
   "slug": "haskey",
   "aliases": [],
   "needs": [
    12,
    136
   ],
   "meaning": "Individuals of a class with the same key value are inferred to be the same.",
   "example": "HasKey(Product () (hasBarcode)). :P1 and :P2 both hasBarcode \"8690504\" → :P1 owl:sameAs :P2."
  },
  {
   "id": 160,
   "topic": 7,
   "name": "Data range (datatype restriction)",
   "slug": "data-range-datatype-restriction",
   "aliases": [
    "Data range",
    "datatype restriction"
   ],
   "needs": [
    12,
    55
   ],
   "meaning": "A restricted datatype inside a class expression: an XSD facet used in OWL.",
   "example": "ObesePerson ≡ Person and (hasBMI some double[>= 30.0]). NormalWeightPerson ≡ Person and (hasBMI some double[>= 18.5, < 25.0]). TC_001 23.92 → normal; TC_004 33.43 → obese. Rule computes, OWL classifies."
  },
  {
   "id": 161,
   "topic": 7,
   "name": "Negative property assertion",
   "slug": "negative-property-assertion",
   "aliases": [],
   "needs": [
    82,
    12
   ],
   "meaning": "States explicitly that a relation does not hold. Use it only for tested absence.",
   "example": "NegativeObjectPropertyAssertion(:Contain :EAN_00001 :Nisin)"
  },
  {
   "id": 162,
   "topic": 7,
   "name": "General class axiom (GCI)",
   "slug": "general-class-axiom-gci",
   "aliases": [
    "General class axiom",
    "GCI"
   ],
   "needs": [
    149,
    101
   ],
   "meaning": "A SubClassOf axiom whose left side is a class expression, not a named class.",
   "example": "Product and (Contain some (Triggers some Allergy)) SubClassOf RiskyProduct."
  },
  {
   "id": 163,
   "topic": 7,
   "name": "SROIQ (DL expressivity)",
   "slug": "sroiq-dl-expressivity",
   "aliases": [
    "SROIQ",
    "DL expressivity"
   ],
   "needs": [
    19,
    112
   ],
   "meaning": "The description logic behind OWL 2 DL. Protégé's metrics panel prints the ontology's DL name; use it for profile checks.",
   "example": "Shown under Ontology metrics for ALLERGY_FIXED.owl."
  },
  {
   "id": 164,
   "topic": 8,
   "name": "Protégé",
   "slug": "protege",
   "aliases": [],
   "needs": [
    112
   ],
   "meaning": "Stanford's ontology editor. Eight steps: set IRI, add classes, declare disjointness, object properties with domain/range, data properties, individuals, run the reasoner, save as RDF/XML.",
   "example": "Reasoner → HermiT → Start; File → Save as RDF/XML."
  },
  {
   "id": 165,
   "topic": 8,
   "name": "Class expression editor",
   "slug": "class-expression-editor",
   "aliases": [],
   "needs": [
    164,
    133
   ],
   "meaning": "Where restrictions are typed. Ctrl+Space completes; a red frame means a syntax error.",
   "example": "Class: RiskyProduct › Equivalent To › [+] → Product and (Contain some (Triggers some Allergy))."
  },
  {
   "id": 166,
   "topic": 8,
   "name": "Explanation (justification)",
   "slug": "explanation-justification",
   "aliases": [
    "Explanation",
    "justification"
   ],
   "needs": [
    126,
    22
   ],
   "meaning": "The minimal set of axioms that causes an inference or a contradiction. Reading it is the key debugging skill.",
   "example": "Explanation for EAN_00004 Type RiskyProduct: EAN_00004 Contain Nisin; Nisin Triggers Lactose; Lactose Type Allergy; RiskyProduct EquivalentTo ..."
  },
  {
   "id": 167,
   "topic": 8,
   "name": "Unsatisfiable class",
   "slug": "unsatisfiable-class",
   "aliases": [],
   "needs": [
    127
   ],
   "meaning": "A class that can never have members; usually a modelling error.",
   "example": "A max 0 restriction combined with an assertion gives an empty-class contradiction."
  },
  {
   "id": 168,
   "topic": 8,
   "name": "Synchronise reasoner",
   "slug": "synchronise-reasoner",
   "aliases": [],
   "needs": [
    126,
    164
   ],
   "meaning": "Refreshes results after an edit. In code: flush().",
   "example": "Reasoner › Synchronise."
  },
  {
   "id": 169,
   "topic": 8,
   "name": "DL Query",
   "slug": "dl-query",
   "aliases": [],
   "needs": [
    164,
    133
   ],
   "meaning": "Ask a class expression without adding a class: the fastest way to test a hypothesis.",
   "example": "Person and (hasAllergy value Lactose) → TC_001, TC_002, TC_003."
  },
  {
   "id": 170,
   "topic": 8,
   "name": "Ontology metrics",
   "slug": "ontology-metrics",
   "aliases": [],
   "needs": [
    13,
    164
   ],
   "meaning": "Counts of axioms, logical axioms, classes, properties, individuals, rules. Many classes but few logical axioms means a taxonomy without logic.",
   "example": "ALLERGY_FIXED.owl: 118 axioms, 93 logical, 6 classes, 9 object properties, 6 data properties, 17 individuals, 7 SWRL rules."
  },
  {
   "id": 171,
   "topic": 8,
   "name": "Materialisation",
   "slug": "materialisation",
   "aliases": [],
   "needs": [
    118
   ],
   "meaning": "Writing inferences into the file as asserted axioms so any client can read them without a reasoner. Inference is temporary; materialisation is permanent.",
   "example": "File → Export inferred axioms; InferredOntologyGenerator; Drools → OWL. PersonAtRisk(TC_001) saved in ALLERGY_INFERRED.owl."
  },
  {
   "id": 172,
   "topic": 8,
   "name": "Protégé plugins",
   "slug": "protege-plugins",
   "aliases": [],
   "needs": [
    164
   ],
   "meaning": "SWRLTab (rules), SQWRLTab (queries), HermiT / Openllet (reasoners), OntoGraf (graph view), Cellfie (individuals from Excel). Install via File → Check for plugins.",
   "example": "OntoGraf shows TC_001 → Lactose ← Nisin and TC_001 → EAN_00004 → Nisin: the cycle where the risk lies."
  },
  {
   "id": 173,
   "topic": 9,
   "name": "Tableau (refutation)",
   "slug": "tableau-refutation",
   "aliases": [
    "Tableau",
    "refutation"
   ],
   "needs": [
    126,
    127
   ],
   "meaning": "The reasoner does not prove directly; it assumes the opposite and tries to build a model. If no model exists, the opposite is false, so the statement is entailed.",
   "example": "Assume \"TC_001 is not at risk\"; if no model can be built, TC_001 is at risk."
  },
  {
   "id": 174,
   "topic": 9,
   "name": "Complexity (2NEXPTIME)",
   "slug": "complexity-2nexptime",
   "aliases": [
    "Complexity",
    "2NEXPTIME"
   ],
   "needs": [
    173,
    20
   ],
   "meaning": "OWL 2 DL reasoning is decidable but 2NEXPTIME in the worst case; optimisations make it fast in practice.",
   "example": "Despite the worst case, a reasoner typically classifies an ontology with thousands of individuals in a few seconds."
  },
  {
   "id": 175,
   "topic": 9,
   "name": "Hypertableau",
   "slug": "hypertableau",
   "aliases": [],
   "needs": [
    173
   ],
   "meaning": "HermiT's variant of tableau, with less branching; strong on number restrictions.",
   "example": "HermiT 1.4.5."
  },
  {
   "id": 176,
   "topic": 9,
   "name": "Reasoner family",
   "slug": "reasoner-family",
   "aliases": [],
   "needs": [
    126,
    121
   ],
   "meaning": "HermiT (hypertableau, OWL 2 DL, the default), Pellet/Openllet (tableau, runs SWRL itself, explanations, SPARQL-DL), JFact (Java port of FaCT++), FaCT++ (C++), ELK (OWL 2 EL only).",
   "example": "Same code, three engines: HermiT risk=4 in 812 ms, Openllet 1104 ms, JFact 935 ms. Results must agree. ELK ignores only and cardinality, so it does not fit."
  },
  {
   "id": 177,
   "topic": 10,
   "name": "Rule",
   "slug": "rule",
   "aliases": [],
   "needs": [
    4
   ],
   "meaning": "An if-then statement: when the body holds, the head is added.",
   "example": "S5_Adult"
  },
  {
   "id": 178,
   "topic": 10,
   "name": "Horn rule",
   "slug": "horn-rule",
   "aliases": [],
   "needs": [
    177
   ],
   "meaning": "A rule whose body is an AND of conditions and whose head is one conclusion.",
   "example": "Every SWRL rule has this shape."
  },
  {
   "id": 179,
   "topic": 10,
   "name": "RuleML",
   "slug": "ruleml",
   "aliases": [],
   "needs": [
    178,
    32
   ],
   "meaning": "A markup language for rules. SWRL = OWL DL + RuleML Horn rules.",
   "example": "Cited as SWRL's origin (W3C submission, 2004)."
  },
  {
   "id": 180,
   "topic": 10,
   "name": "SWRL",
   "slug": "swrl",
   "aliases": [],
   "needs": [
    112,
    178,
    179
   ],
   "meaning": "Semantic Web Rule Language: Horn-style rules over OWL classes and properties. Sits above OWL, below the query layer.",
   "example": "S1 to S7 in the allergy project: the risk chain and the BMI calculation."
  },
  {
   "id": 181,
   "topic": 10,
   "name": "Body (antecedent)",
   "slug": "body-antecedent",
   "aliases": [
    "Body",
    "antecedent"
   ],
   "needs": [
    180
   ],
   "meaning": "The conditions before the arrow, joined by ^ (AND).",
   "example": "Person(?p) ^ hasAge(?p, ?a) ^ swrlb:greaterThanOrEqual(?a, 18)"
  },
  {
   "id": 182,
   "topic": 10,
   "name": "Head (consequent)",
   "slug": "head-consequent",
   "aliases": [
    "Head",
    "consequent"
   ],
   "needs": [
    180
   ],
   "meaning": "What is written when the body matches.",
   "example": "-> Adult(?p)"
  },
  {
   "id": 183,
   "topic": 10,
   "name": "Variable",
   "slug": "variable",
   "aliases": [],
   "needs": [
    180
   ],
   "meaning": "?name; bound to an individual or a value when the rule matches.",
   "example": "?p"
  },
  {
   "id": 184,
   "topic": 10,
   "name": "Atom",
   "slug": "atom",
   "aliases": [],
   "needs": [
    181,
    182,
    183
   ],
   "meaning": "One condition or conclusion. Kinds: class, object property, data property, built-in, sameAs/differentFrom, data range, individual constant.",
   "example": "Person(?p); Contain(?u, ?f); hasAge(?p, ?a); swrlb:divide(?b, ?w, ?h2); xsd:int(?a); Triggers(?f, Lactose)."
  },
  {
   "id": 185,
   "topic": 10,
   "name": "Class atom",
   "slug": "class-atom",
   "aliases": [],
   "needs": [
    184,
    10
   ],
   "meaning": "C(?x). In the head it writes a new membership. In the body it also sees memberships inferred by RDFS/OWL.",
   "example": "Effected_Allergen(?p, ?f) -> PersonAtRisk(?p). Adult(?p) in a body also matches inferred adults."
  },
  {
   "id": 186,
   "topic": 10,
   "name": "Object vs data property atom",
   "slug": "object-vs-data-property-atom",
   "aliases": [],
   "needs": [
    184,
    12
   ],
   "meaning": "An object property atom's second argument is an individual; a data property atom's is a value. Mixing them is the commonest error.",
   "example": "hasAllergy(?p, \"Lactose\") never matches: Lactose is an individual, not text."
  },
  {
   "id": 187,
   "topic": 10,
   "name": "Built-in",
   "slug": "built-in",
   "aliases": [],
   "needs": [
    184
   ],
   "meaning": "A swrlb: function. Comparison: equal, notEqual, lessThan, greaterThanOrEqual. Arithmetic: add, subtract, multiply, divide, pow, round. Text: stringConcat, contains, matches, upperCase. Dates: date, dayTimeDuration, subtractDates. Lists: listConcat, length, member.",
   "example": "swrlb:matches(?c, \"E3[0-9]{2}\") marks Ascorbic_Acid (E300) as Antioxidant; swrlb:stringConcat(?msg, \"RISK: \", ?n) gives \"RISK: Ayse\"."
  },
  {
   "id": 188,
   "topic": 10,
   "name": "Result-first convention",
   "slug": "result-first-convention",
   "aliases": [],
   "needs": [
    187
   ],
   "meaning": "In arithmetic built-ins the first argument receives the result. Comparisons return only true or false.",
   "example": "swrlb:multiply(?h2, ?h, ?h) means ?h2 = ?h × ?h; swrlb:divide(?b, ?w, ?h2) means ?b = ?w ÷ ?h2."
  },
  {
   "id": 189,
   "topic": 10,
   "name": "Safe rule",
   "slug": "safe-rule",
   "aliases": [],
   "needs": [
    183,
    182
   ],
   "meaning": "Every head variable must be bound in the body. SWRL cannot create new individuals.",
   "example": "Wrong: Person(?p) -> Effected_Allergen(?p, ?f). Right: add ChooseProduct(?p, ?u) ^ Contain(?u, ?f) to the body."
  },
  {
   "id": 190,
   "topic": 10,
   "name": "DL-safe restriction",
   "slug": "dl-safe-restriction",
   "aliases": [],
   "needs": [
    189,
    20
   ],
   "meaning": "Rule variables bind only to named individuals. This keeps OWL DL + rules decidable; rules do not see anonymous individuals (ones only known to exist).",
   "example": "No problem in the project: every person, product, additive and allergy is a named individual."
  },
  {
   "id": 191,
   "topic": 10,
   "name": "Specific vs generic rule",
   "slug": "specific-vs-generic-rule",
   "aliases": [],
   "needs": [
    180,
    183
   ],
   "meaning": "A specific rule hard-codes individuals: easy to read, but one rule per additive, so it does not scale. A generic rule uses shared variables.",
   "example": "S1_FishRisk fixes Fish and Sodium_Ascorbite; S2 and S3 are near copies. S6_GenericAllergen replaces S1 to S3 because ?al is shared by hasAllergy and Triggers."
  },
  {
   "id": 192,
   "topic": 10,
   "name": "Arithmetic rule",
   "slug": "arithmetic-rule",
   "aliases": [],
   "needs": [
    187,
    188
   ],
   "meaning": "A rule that computes a new value.",
   "example": "S4_BMI: TC_004 w=91.0, h=1.65 → h2=2.7225 → b=33.43. The temporary ?h2 needs no property."
  },
  {
   "id": 193,
   "topic": 10,
   "name": "Threshold rule",
   "slug": "threshold-rule",
   "aliases": [],
   "needs": [
    187
   ],
   "meaning": "Classifies by comparing with a limit.",
   "example": "S5_Adult: TC_001 (38) Adult, TC_003 (35) Adult, TC_004 (54) Adult, TC_002 (13) not."
  },
  {
   "id": 194,
   "topic": 10,
   "name": "Negative test case",
   "slug": "negative-test-case",
   "aliases": [],
   "needs": [
    193
   ],
   "meaning": "An individual for which a rule must not fire; proves the threshold is written right.",
   "example": "TC_002 (13) must not become Adult."
  },
  {
   "id": 195,
   "topic": 10,
   "name": "Silent literal-type failure",
   "slug": "silent-literal-type-failure",
   "aliases": [],
   "needs": [
    76,
    187
   ],
   "meaning": "If a value is an untyped string, numeric built-ins do not match and the rule produces nothing, with no error.",
   "example": "`<hasWeight>`67.5`</hasWeight>` without rdf:datatype: S4 runs and returns nothing. Write each rule's expected output count in advance."
  },
  {
   "id": 196,
   "topic": 10,
   "name": "Negation in SWRL (monotonicity)",
   "slug": "negation-in-swrl-monotonicity",
   "aliases": [
    "Negation in SWRL",
    "monotonicity"
   ],
   "needs": [
    180,
    82
   ],
   "meaning": "SWRL has no not atom. Reasoning is monotonic (new facts never remove conclusions) and the world is open, so missing data cannot count as absence. Options: state negatives explicitly, use OWL closure + only, or SQWRL set difference.",
   "example": "\"Person with no allergen\" cannot be written. K4_SafeChoice needs an explicit NotTriggers property."
  },
  {
   "id": 197,
   "topic": 10,
   "name": "swrl:Imp",
   "slug": "swrl-imp",
   "aliases": [
    "Imp"
   ],
   "needs": [
    180,
    87
   ],
   "meaning": "How a rule is stored in RDF/XML: body and head as RDF lists of atoms. Do not hand-edit.",
   "example": "`<swrl:Imp rdf:about=\"#S5_Adult\">` `<swrl:body>` `<swrl:AtomList>` ..."
  },
  {
   "id": 198,
   "topic": 10,
   "name": "Rule engine",
   "slug": "rule-engine",
   "aliases": [],
   "needs": [
    177
   ],
   "meaning": "Software that matches rule bodies against facts and writes the heads.",
   "example": "Drools."
  },
  {
   "id": 199,
   "topic": 10,
   "name": "Forward chaining",
   "slug": "forward-chaining",
   "aliases": [],
   "needs": [
    198
   ],
   "meaning": "Start from the facts, fire every rule whose body matches, repeat with the new facts.",
   "example": "S1 to S3 write sub-properties → RDFS lifts them to Effected_Allergen → S6 → S7 gives PersonAtRisk. The engine finds this order itself."
  },
  {
   "id": 200,
   "topic": 10,
   "name": "Fixed point",
   "slug": "fixed-point",
   "aliases": [],
   "needs": [
    199
   ],
   "meaning": "The state where another round adds nothing; the engine stops there. Rule order is not writing order.",
   "example": "ObeseAtRisk cannot fire before S4 has written hasBMI; the engine waits for it."
  },
  {
   "id": 201,
   "topic": 10,
   "name": "Drools",
   "slug": "drools",
   "aliases": [],
   "needs": [
    198,
    199
   ],
   "meaning": "The production-rule engine SWRLAPI uses to run SWRL.",
   "example": "1 OWL+SWRL → Drools: \"Transferred 118 OWL axioms and 7 SWRL rules\". 2 Run Drools: \"14 inferred axioms\". 3 Drools → OWL. Skip step 3 and the ontology does not change."
  },
  {
   "id": 202,
   "topic": 10,
   "name": "SWRLTab",
   "slug": "swrltab",
   "aliases": [],
   "needs": [
    164,
    180,
    201
   ],
   "meaning": "Protégé tab to write, list and run rules. A rule must have a name.",
   "example": "Rule editor: Name S6_GenericAllergen, Comment \"Generic risk chain\", \"Rule is valid\"."
  },
  {
   "id": 203,
   "topic": 10,
   "name": "DL reasoner vs rule engine",
   "slug": "dl-reasoner-vs-rule-engine",
   "aliases": [],
   "needs": [
    126,
    198,
    190
   ],
   "meaning": "HermiT: tableau, open world, no arithmetic, results in memory, sees anonymous individuals, finds inconsistency. Drools: forward chaining, arithmetic via built-ins, writes results into the ontology, DL-safe, does not find inconsistency. Split: SWRL computes and chains, OWL classifies and checks.",
   "example": "Pipeline steps 3 and 7 (HermiT checks) versus step 5 (Drools infer())."
  },
  {
   "id": 204,
   "topic": 10,
   "name": "ROWL",
   "slug": "rowl",
   "aliases": [],
   "needs": [
    180,
    162
   ],
   "meaning": "Protégé plugin that turns some SWRL rules into OWL axioms. Cannot translate arithmetic or built-ins.",
   "example": "Product(?u) ^ Contain(?u, ?f) ^ Triggers(?f, ?al) -> RiskyProduct(?u) becomes a general class axiom (GCI). Gain: no rule engine. Loss: which additive is guilty. S4 (BMI) cannot be translated."
  },
  {
   "id": 205,
   "topic": 10,
   "name": "RIF",
   "slug": "rif",
   "aliases": [],
   "needs": [
    177
   ],
   "meaning": "W3C Rule Interchange Format; on the rule layer next to SWRL.",
   "example": "RIF sits on the rule layer of the stack, next to SWRL."
  },
  {
   "id": 206,
   "topic": 10,
   "name": "OWL 2 RL materialisation / RDFox",
   "slug": "owl-2-rl-materialisation-rdfox",
   "aliases": [
    "OWL 2 RL materialisation",
    "RDFox"
   ],
   "needs": [
    121,
    171
   ],
   "meaning": "Running OWL 2 RL as rules to precompute all inferences; scales to very large data.",
   "example": "Useful when a catalogue grows to millions of products and every inference should be computed ahead of time."
  },
  {
   "id": 207,
   "topic": 10,
   "name": "SPIN / SHACL Rules",
   "slug": "spin-shacl-rules",
   "aliases": [
    "SPIN",
    "SHACL Rules"
   ],
   "needs": [
    91,
    177
   ],
   "meaning": "SPARQL-based rules on an RDF stack.",
   "example": "Named as an alternative to SWRL."
  },
  {
   "id": 208,
   "topic": 11,
   "name": "OWL API",
   "slug": "owl-api",
   "aliases": [],
   "needs": [
    112,
    13
   ],
   "meaning": "Java library that works at the axiom level, not the triple level, with one interface for all reasoners.",
   "example": "df.getOWLObjectSomeValuesFrom(contain, additives) is one object; in Jena the same restriction is 6 to 8 triples plus blank nodes."
  },
  {
   "id": 209,
   "topic": 11,
   "name": "OWLOntologyManager",
   "slug": "owlontologymanager",
   "aliases": [],
   "needs": [
    208
   ],
   "meaning": "Loads, saves and applies changes.",
   "example": "OWLManager.createOWLOntologyManager()"
  },
  {
   "id": 210,
   "topic": 11,
   "name": "OWLDataFactory",
   "slug": "owldatafactory",
   "aliases": [],
   "needs": [
    208
   ],
   "meaning": "Makes entities and axioms. A factory, not a store.",
   "example": "man.getOWLDataFactory()"
  },
  {
   "id": 211,
   "topic": 11,
   "name": "OWLOntology (a set of axioms)",
   "slug": "owlontology-a-set-of-axioms",
   "aliases": [
    "OWLOntology",
    "a set of axioms"
   ],
   "needs": [
    208,
    13
   ],
   "meaning": "An ontology is an unordered set of axioms with no duplicates; entities exist only through axioms.",
   "example": "Adding the same axiom twice leaves the count unchanged."
  },
  {
   "id": 212,
   "topic": 11,
   "name": "OWLEntity / OWLClassExpression / OWLAxiom",
   "slug": "owlentity-owlclassexpression-owlaxiom",
   "aliases": [
    "OWLEntity",
    "OWLClassExpression",
    "OWLAxiom"
   ],
   "needs": [
    208,
    133
   ],
   "meaning": "Everything is an OWLObject. Entities have IRIs; class expressions are named or anonymous classes; only axioms can be added. All objects are immutable: delete and re-add instead of editing.",
   "example": "OWLClass is both an OWLEntity and an OWLClassExpression."
  },
  {
   "id": 213,
   "topic": 11,
   "name": "Reference vs adding (addAxiom)",
   "slug": "reference-vs-adding-addaxiom",
   "aliases": [
    "Reference vs adding",
    "addAxiom"
   ],
   "needs": [
    210,
    211
   ],
   "meaning": "getOWLClass(...) only makes a reference; only addAxiom changes the ontology.",
   "example": "df.getOWLClass(NS + \"Vegan\") leaves getAxiomCount() unchanged; man.addAxiom(ont, df.getOWLDeclarationAxiom(c)) adds one."
  },
  {
   "id": 214,
   "topic": 11,
   "name": "Declaration axiom",
   "slug": "declaration-axiom",
   "aliases": [],
   "needs": [
    113,
    213
   ],
   "meaning": "Says an entity exists. Not needed when another axiom already mentions it.",
   "example": "4 declarations for Person, Product, FoodAdditives, Allergy. Not needed for EAN_00005: its class assertion implies it."
  },
  {
   "id": 215,
   "topic": 11,
   "name": "Assertion axioms",
   "slug": "assertion-axioms",
   "aliases": [],
   "needs": [
    117,
    208
   ],
   "meaning": "ABox facts in code: ClassAssertion (Protégé's Types row), ObjectPropertyAssertion(P, subject, object), DataPropertyAssertion.",
   "example": "getOWLClassAssertionAxiom(cls(\"Product\"), ind(\"EAN_00005\")); getOWLObjectPropertyAssertionAxiom(op(\"Contain\"), ind(\"EAN_00005\"), ind(\"Whey_Protein\")). 5 axioms in total; S6 fires for TC_001 (Lactose) and TC_004 (Gluten) if they choose it."
  },
  {
   "id": 216,
   "topic": 11,
   "name": "getOWLLiteral and literal types",
   "slug": "getowlliteral-and-literal-types",
   "aliases": [],
   "needs": [
    76,
    208
   ],
   "meaning": "The Java argument type decides the literal type.",
   "example": "getOWLLiteral(38) → \"38\"^^xsd:int (S5 works); getOWLLiteral(\"38\") → xsd:string (S5 fails); getOWLLiteral(\"Riskli\", \"tr\") → \"Riskli\"@tr."
  },
  {
   "id": 217,
   "topic": 11,
   "name": "Signature",
   "slug": "signature",
   "aliases": [],
   "needs": [
    211
   ],
   "meaning": "All entities named in the ontology. Not the same as the axiom count.",
   "example": "Class 8, object properties 9, data properties 6, individuals 17 (generated file: 121 axioms, 96 logical)."
  },
  {
   "id": 218,
   "topic": 11,
   "name": "EntitySearcher",
   "slug": "entitysearcher",
   "aliases": [],
   "needs": [
    208,
    118
   ],
   "meaning": "Reads asserted values only; inferred values need the reasoner.",
   "example": "EntitySearcher.getObjectPropertyValues(ind(\"TC_003\"), op(\"hasAllergy\"), ont) → Fish, Lactose."
  },
  {
   "id": 219,
   "topic": 11,
   "name": "Ontology change (AddAxiom / RemoveAxiom)",
   "slug": "ontology-change-addaxiom-removeaxiom",
   "aliases": [
    "Ontology change",
    "AddAxiom",
    "RemoveAxiom"
   ],
   "needs": [
    209
   ],
   "meaning": "Batch changes. Removal needs the exact same axiom; a different literal type fails silently.",
   "example": "Remove EAN_00001 Contain Alginic_Acid; if the axiom is not identical, applied comes back empty."
  },
  {
   "id": 220,
   "topic": 11,
   "name": "Change listener (audit trail)",
   "slug": "change-listener-audit-trail",
   "aliases": [
    "Change listener",
    "audit trail"
   ],
   "needs": [
    219,
    23
   ],
   "meaning": "Logs every added and removed axiom: who added what, when.",
   "example": "The practical counterpart of the Trust layer."
  },
  {
   "id": 221,
   "topic": 11,
   "name": "Imports and import closure",
   "slug": "imports-and-import-closure",
   "aliases": [],
   "needs": [
    211,
    26
   ],
   "meaning": "One ontology imports another. Imports.INCLUDED reads the closure; reasoners always use it. AutoIRIMapper maps remote IRIs to local files.",
   "example": "The service ontology imports http://example.org/AllergyOntology."
  },
  {
   "id": 222,
   "topic": 11,
   "name": "Document format",
   "slug": "document-format",
   "aliases": [],
   "needs": [
    84,
    208
   ],
   "meaning": "Class that picks the output syntax.",
   "example": "RDFXMLDocumentFormat (project), TurtleDocumentFormat, FunctionalSyntaxDocumentFormat, ManchesterSyntaxDocumentFormat, OWLXMLDocumentFormat."
  },
  {
   "id": 223,
   "topic": 11,
   "name": "Profile checker",
   "slug": "profile-checker",
   "aliases": [],
   "needs": [
    121,
    208
   ],
   "meaning": "Tests whether an ontology is inside a profile and lists violations. Adding rules does not push it out of DL; SWRL is a separate layer.",
   "example": "new OWL2DLProfile().checkOntology(ont).isInProfile()"
  },
  {
   "id": 224,
   "topic": 11,
   "name": "Version pinning",
   "slug": "version-pinning",
   "aliases": [],
   "needs": [
    208
   ],
   "meaning": "Keep the whole project on one OWL API branch; mixed versions cause NoSuchMethodError.",
   "example": "OWL API 4.5.29, HermiT 1.4.5.519, swrlapi-drools-engine 2.1.2, Java 8. Check with mvn dependency:tree."
  },
  {
   "id": 225,
   "topic": 11,
   "name": "OWLReasoner / ReasonerFactory",
   "slug": "owlreasoner-reasonerfactory",
   "aliases": [
    "OWLReasoner",
    "ReasonerFactory"
   ],
   "needs": [
    126,
    208,
    176
   ],
   "meaning": "One interface, many engines; only the factory line changes.",
   "example": "new org.semanticweb.HermiT.ReasonerFactory(); new openllet.owlapi.OpenlletReasonerFactory(); new JFactFactory(); new ElkReasonerFactory()."
  },
  {
   "id": 226,
   "topic": 11,
   "name": "Reasoner queries",
   "slug": "reasoner-queries",
   "aliases": [],
   "needs": [
    225,
    127,
    128,
    129
   ],
   "meaning": "isConsistent(); getUnsatisfiableClasses(); getSubClasses / getSuperClasses(c, direct); getInstances(c, direct); getTypes(i, direct); getObjectPropertyValues; isEntailed(axiom). true = direct only, false = whole hierarchy. Results are NodeSets (equivalent classes grouped), flattened with getFlattened(). isEntailed false means \"not entailed\", not \"false\".",
   "example": "getInstances(PersonAtRisk) → TC_001 to TC_004; getTypes(TC_001) → Person, Adult, PersonAtRisk, LactoseIntolerantPerson; isEntailed(PersonAtRisk(TC_001)) → true."
  },
  {
   "id": 227,
   "topic": 11,
   "name": "Buffering and flush()",
   "slug": "buffering-and-flush",
   "aliases": [
    "Buffering and flush"
   ],
   "needs": [
    225
   ],
   "meaning": "The reasoner buffers changes; after an edit call flush() or make a new reasoner, or you get old results.",
   "example": "addAxiom, then r.flush(), then getInstances."
  },
  {
   "id": 228,
   "topic": 11,
   "name": "precomputeInferences",
   "slug": "precomputeinferences",
   "aliases": [],
   "needs": [
    225
   ],
   "meaning": "Computes the hierarchy and class assertions up front.",
   "example": "r.precomputeInferences(InferenceType.CLASS_ASSERTIONS, InferenceType.CLASS_HIERARCHY)"
  },
  {
   "id": 229,
   "topic": 11,
   "name": "InferredOntologyGenerator",
   "slug": "inferredontologygenerator",
   "aliases": [],
   "needs": [
    171,
    225
   ],
   "meaning": "Writes chosen kinds of inferred axioms into the ontology. Pick only what readers need.",
   "example": "Class assertions (PersonAtRisk), subclasses (RiskyProduct), property assertions (Effected_Allergen); skip disjoint classes, it bloats the file."
  },
  {
   "id": 230,
   "topic": 11,
   "name": "ExplanationGenerator",
   "slug": "explanationgenerator",
   "aliases": [],
   "needs": [
    166,
    225
   ],
   "meaning": "The code version of Protégé's Explain.",
   "example": "Nisin typed as both FoodAdditives and Allergy → isConsistent() false, justified by FoodAdditives(Nisin), Allergy(Nisin), DisjointClasses(...)."
  },
  {
   "id": 231,
   "topic": 11,
   "name": "SWRLAPI",
   "slug": "swrlapi",
   "aliases": [],
   "needs": [
    180,
    208
   ],
   "meaning": "Stanford library that reads and writes rules and hands them to the engine. One Maven dependency brings SWRLAPI, Drools and SQWRL.",
   "example": "swrlapi-drools-engine 2.1.2"
  },
  {
   "id": 232,
   "topic": 11,
   "name": "SWRLRuleEngine and infer()",
   "slug": "swrlruleengine-and-infer",
   "aliases": [
    "SWRLRuleEngine and infer"
   ],
   "needs": [
    231,
    201,
    171
   ],
   "meaning": "createSWRLRuleEngine(ont), then infer(): transfer, run, write back. The code version of the three buttons. Results are asserted, so EntitySearcher can read them.",
   "example": "Axiom count before and after: \"Rule output: 14 axioms\". 0 means a literal-type or namespace error."
  },
  {
   "id": 233,
   "topic": 11,
   "name": "createSWRLRule",
   "slug": "createswrlrule",
   "aliases": [],
   "needs": [
    232
   ],
   "meaning": "Adds a rule as text in Protégé syntax; a bad rule raises SWRLParseException or SWRLRuleEngineException.",
   "example": "createSWRLRule(\"S8_Obese\", \"Person(?p) ^ hasBMI(?p, ?b) ^ swrlb:greaterThanOrEqual(?b, 30.0) -> ObesePerson(?p)\"). S9 with \"18\" as text fails: incompatible argument types (xsd:int, xsd:string)."
  },
  {
   "id": 234,
   "topic": 11,
   "name": "SQWRL",
   "slug": "sqwrl",
   "aliases": [],
   "needs": [
    180
   ],
   "meaning": "Semantic Query-Enhanced Web Rule Language: a SWRL body with a query operator in the head. Returns a table and never changes the ontology.",
   "example": "Person(?p) ^ hasAge(?p,?a) ^ swrlb:greaterThan(?a,18) -> sqwrl:select(?p, ?a)"
  },
  {
   "id": 235,
   "topic": 11,
   "name": "sqwrl:select / selectDistinct",
   "slug": "sqwrl-select-selectdistinct",
   "aliases": [
    "sqwrl:select",
    "select",
    "selectDistinct"
   ],
   "needs": [
    234
   ],
   "meaning": "Chooses columns; selectDistinct drops repeats.",
   "example": "Q1: Person(?p) ^ hasName(?p, ?n) ^ hasBMI(?p, ?b) -> sqwrl:select(?n, ?b): Ayse 23.92, FATMA 28.26, MEHMET 26.60, AYNUR 33.43. Empty before infer(), since S4 writes hasBMI."
  },
  {
   "id": 236,
   "topic": 11,
   "name": "Aggregates (count, sum, avg, min, max)",
   "slug": "aggregates-count-sum-avg-min-max",
   "aliases": [
    "Aggregates",
    "count",
    "sum",
    "avg",
    "min",
    "max"
   ],
   "needs": [
    234
   ],
   "meaning": "Summaries over the matches.",
   "example": "Product(?u) ^ Contain(?u, ?f) -> sqwrl:count(?f)"
  },
  {
   "id": 237,
   "topic": 11,
   "name": "orderBy / orderByDescending / limit / columnNames",
   "slug": "orderby-orderbydescending-limit-columnnames",
   "aliases": [
    "orderBy",
    "orderByDescending",
    "limit",
    "columnNames"
   ],
   "needs": [
    234
   ],
   "meaning": "Sort, cap the rows, name the columns.",
   "example": "... -> sqwrl:select(?n, ?b) ^ sqwrl:orderByDescending(?b) ^ sqwrl:limit(2) → AYNUR 33.43, FATMA 28.26."
  },
  {
   "id": 238,
   "topic": 11,
   "name": "Set operations (makeSet, difference, intersection)",
   "slug": "set-operations-makeset-difference-intersection",
   "aliases": [
    "Set operations",
    "makeSet",
    "difference",
    "intersection"
   ],
   "needs": [
    234,
    83
   ],
   "meaning": "Build sets and combine them. Set difference gives negation at query level: a closed world inside the query only.",
   "example": "Person(?p) ^ sqwrl:makeSet(?all, ?p) ^ PersonAtRisk(?r) ^ sqwrl:makeSet(?risky, ?r) ^ sqwrl:difference(?safe, ?all, ?risky) -> sqwrl:select(?safe)"
  },
  {
   "id": 239,
   "topic": 11,
   "name": "SQWRLQueryEngine / SQWRLResult",
   "slug": "sqwrlqueryengine-sqwrlresult",
   "aliases": [
    "SQWRLQueryEngine",
    "SQWRLResult"
   ],
   "needs": [
    234,
    231
   ],
   "meaning": "Run a named query from Java and read rows like JDBC. The wrong getter throws, so nothing fails silently.",
   "example": "runSQWRLQuery(\"Q1\", ...); while (res.next()) res.getValue(\"n\").getLiteral()."
  },
  {
   "id": 240,
   "topic": 11,
   "name": "SQWRLTab",
   "slug": "sqwrltab",
   "aliases": [],
   "needs": [
    164,
    234
   ],
   "meaning": "Protégé tab to run queries and save results as CSV. Safe to experiment: it changes nothing.",
   "example": "AYNUR 33.43, FATMA 28.26, MEHMET 26.60."
  },
  {
   "id": 241,
   "topic": 11,
   "name": "Eight-step pipeline (Main.java)",
   "slug": "eight-step-pipeline-main-java",
   "aliases": [
    "Eight-step pipeline",
    "Main.java"
   ],
   "needs": [
    232,
    226,
    234,
    229
   ],
   "meaning": "Load → inventory → HermiT pre-check → set up rule engine → infer() → SQWRL → HermiT post-check → save the inferred file. Steps 3 and 7 are the same check; the difference is the proof.",
   "example": "PersonAtRisk before: []; after: [TC_001, TC_002, TC_003, TC_004]. Adult after: [TC_001, TC_003, TC_004]."
  },
  {
   "id": 242,
   "topic": 12,
   "name": "Web service",
   "slug": "web-service",
   "aliases": [],
   "needs": [],
   "meaning": "A program called over the network.",
   "example": "GET /allergy/check?tc=TC_001&ean=EAN_00004"
  },
  {
   "id": 243,
   "topic": 12,
   "name": "WSDL",
   "slug": "wsdl",
   "aliases": [],
   "needs": [
    242,
    50
   ],
   "meaning": "The syntactic contract: where to call and with which XML types. It does not say what the service does.",
   "example": "Operation checkProduct with tc and ean as xs:string and risk as xs:boolean. \"checkProduct\" is just text."
  },
  {
   "id": 244,
   "topic": 12,
   "name": "Semantic web service",
   "slug": "semantic-web-service",
   "aliases": [],
   "needs": [
    242,
    9
   ],
   "meaning": "A service whose inputs and outputs are typed by ontology classes, so discovery, invocation and composition can be automatic.",
   "example": "Inputs typed Person and Product, not xs:string."
  },
  {
   "id": 245,
   "topic": 12,
   "name": "OWL-S",
   "slug": "owl-s",
   "aliases": [],
   "needs": [
    244,
    112
   ],
   "meaning": "An upper ontology for services (W3C Member Submission, 2004) in three parts.",
   "example": "AllergyCheckService presents AllergyCheckProfile, describedBy AllergyCheckProcess, supports AllergyCheckGrounding."
  },
  {
   "id": 246,
   "topic": 12,
   "name": "Service profile",
   "slug": "service-profile",
   "aliases": [],
   "needs": [
    245
   ],
   "meaning": "What the service does (its advert). Discovery reads only this.",
   "example": "serviceName \"Allergy Risk Check\"; hasInput PersonIn, ProductIn; hasOutput RiskOut."
  },
  {
   "id": 247,
   "topic": 12,
   "name": "IOPE",
   "slug": "iope",
   "aliases": [],
   "needs": [
    246,
    180
   ],
   "meaning": "Input, Output, Precondition, Effect. Precondition and effect can be written in SWRL.",
   "example": "Input: Person, Product. Output: risky additives, risk status. Precondition: Person(?p) ^ hasAllergy(?p, ?a) → CanBeChecked(?p). Effect: Effected_Allergen(?p, ?f) → PersonAtRisk(?p), the same as S7."
  },
  {
   "id": 248,
   "topic": 12,
   "name": "parameterType",
   "slug": "parametertype",
   "aliases": [],
   "needs": [
    247,
    26
   ],
   "meaning": "Types a parameter with an ontology class IRI; subclasses such as Adult are accepted automatically.",
   "example": "PersonIn parameterType http://example.org/AllergyOntology#Person."
  },
  {
   "id": 249,
   "topic": 12,
   "name": "Process model",
   "slug": "process-model",
   "aliases": [],
   "needs": [
    245
   ],
   "meaning": "How the service works.",
   "example": "Load profile → load content → run rules → build report."
  },
  {
   "id": 250,
   "topic": 12,
   "name": "Atomic / simple / composite process",
   "slug": "atomic-simple-composite-process",
   "aliases": [
    "Atomic",
    "simple",
    "composite process"
   ],
   "needs": [
    249
   ],
   "meaning": "Atomic: one directly callable step. Simple: abstract, not callable. Composite: sub-processes joined by control constructs.",
   "example": "CheckRiskProcess (atomic). AllergyCheckProcess (composite): Sequence of LoadPersonProfile, LoadProductContent, RunSWRLRules, BuildRiskReport."
  },
  {
   "id": 251,
   "topic": 12,
   "name": "Control constructs",
   "slug": "control-constructs",
   "aliases": [],
   "needs": [
    250
   ],
   "meaning": "Sequence, Split, Split-Join, If-Then-Else, Repeat-While, Choice.",
   "example": "If-Then-Else: if at risk, suggest an alternative product. Repeat-While: each product in the basket. Choice: local ontology or remote SPARQL endpoint."
  },
  {
   "id": 252,
   "topic": 12,
   "name": "Binding (data flow)",
   "slug": "binding-data-flow",
   "aliases": [
    "Binding",
    "data flow"
   ],
   "needs": [
    249
   ],
   "meaning": "Declares how one step's outputs feed the next (process:Binding).",
   "example": "LoadProductContent: in chosenProduct → out additives[]."
  },
  {
   "id": 253,
   "topic": 12,
   "name": "Grounding",
   "slug": "grounding",
   "aliases": [],
   "needs": [
    245,
    243
   ],
   "meaning": "How to call it: maps abstract parameters to a concrete endpoint and message parts.",
   "example": "PersonIn mapped to the WSDL message part tc."
  },
  {
   "id": 254,
   "topic": 12,
   "name": "Service discovery and match degrees",
   "slug": "service-discovery-and-match-degrees",
   "aliases": [],
   "needs": [
    244,
    128
   ],
   "meaning": "Requested and offered types are compared by the reasoner (subclass checks), not text similarity. Degrees: Exact, Plug-in, Subsume, Fail.",
   "example": "Exact: Person → Person. Plug-in: client asks Adult, service accepts Person. Subsume: client asks Person, service accepts only Adult. Fail: Product vs Allergy."
  },
  {
   "id": 255,
   "topic": 12,
   "name": "Service composition",
   "slug": "service-composition",
   "aliases": [],
   "needs": [
    246
   ],
   "meaning": "Chaining services when one's output type fits the next one's input.",
   "example": "suggestAlternatives(\"TC_001\") → [EAN_00001, EAN_00002]."
  },
  {
   "id": 256,
   "topic": 12,
   "name": "Gateway pattern",
   "slug": "gateway-pattern",
   "aliases": [],
   "needs": [
    208
   ],
   "meaning": "One class holds all IRI knowledge, so the endpoint never touches the ontology.",
   "example": "OntologyGateway with ind(), op(), cls() helpers."
  },
  {
   "id": 257,
   "topic": 12,
   "name": "WSMO, SAWSDL, Hydra",
   "slug": "wsmo-sawsdl-hydra",
   "aliases": [],
   "needs": [
    245
   ],
   "meaning": "Alternatives: WSMO/WSML (goal-oriented, research), SAWSDL (light semantic annotations on WSDL, a W3C Recommendation), Hydra + JSON-LD (REST + linked data, the most common today).",
   "example": "Pick WSMO for goal-driven research systems, SAWSDL to annotate an existing WSDL, and Hydra + JSON-LD for a REST API."
  },
  {
   "id": 258,
   "topic": 13,
   "name": "SOSA/SSN",
   "slug": "sosa-ssn",
   "aliases": [],
   "needs": [
    9,
    112
   ],
   "meaning": "W3C ontologies (2017 Recommendation) for sensors, observations, samples and actuators. Useful whenever you need to record measurements, such as sensor readings or performance figures.",
   "example": ""
  }
 ]
};
