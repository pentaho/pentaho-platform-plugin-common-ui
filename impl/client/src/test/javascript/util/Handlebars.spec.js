/*! ******************************************************************************
 *
 * Pentaho
 *
 * Copyright (C) 2026 by Hitachi Vantara, LLC : http://www.pentaho.com
 *
 * Use of this software is governed by the Business Source License included
 * in the LICENSE.TXT file.
 *
 * Change Date: 2029-07-20
 ******************************************************************************/

define(["common-ui/handlebars", "common-ui/util/HandlebarsCompiler"], function(Handlebars, HandlebarsCompiler) {
  "use strict";

  describe("Common UI Handlebars", function() {
    it("loads the patched version through AMD and the legacy global", function() {
      expect(Handlebars.VERSION).toBe("4.7.10");
      expect(window.Handlebars.VERSION).toBe("4.7.10");
      expect(typeof window.Handlebars.compile).toBe("function");
    });

    it("renders escaped values, conditionals and lists", function() {
      var template = Handlebars.compile("{{#if title}}<h1>{{title}}</h1>{{/if}}{{#each items}}[{{this}}]{{/each}}");
      expect(template({title: "<Common UI>", items: ["one", "two"]}))
        .toBe("<h1>&lt;Common UI&gt;</h1>[one][two]");
    });

    it("supports registered helpers and partials", function() {
      var instance = Handlebars.create();
      instance.registerHelper("upper", function(value) { return value.toUpperCase(); });
      instance.registerPartial("item", "{{upper name}}");
      expect(instance.compile("{{> item}}")({name: "pentaho"})).toBe("PENTAHO");
    });

    it("keeps the legacy compiler and callback working", function() {
      var callback = jasmine.createSpy("postCompile");
      expect(HandlebarsCompiler.compile("  Hello {{name}}  ", {name: "Pentaho"}, callback)).toBe("Hello Pentaho");
      expect(callback).toHaveBeenCalledWith("Hello Pentaho");
    });

    it("does not expose Function through an own constructor on Function.prototype", function() {
      // CVE-2026-106445: checking own properties must not bypass the constructor deny list.
      var template = Handlebars.compile('{{lookup (lookup fn "__proto__") "constructor"}}');
      expect(template({fn: function() {}}, {allowProtoMethodsByDefault: true})).toBe("");
    });
  });
});