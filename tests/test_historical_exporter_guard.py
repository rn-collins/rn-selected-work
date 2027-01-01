"""Tests for the public exporter boundary; entirely fictional fixtures."""
import importlib.util
import pathlib
import tempfile
import unittest
from unittest.mock import patch
import json

root = pathlib.Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('public_exporter', root / 'scripts/export_essays.py')
exporter = importlib.util.module_from_spec(spec)
spec.loader.exec_module(exporter)

class GuardTests(unittest.TestCase):
    def test_exact_families(self):
        self.assertEqual(exporter.HISTORICAL_ACCOUNTS, {'dda','ddw27','editions','makers','venues'})
        self.assertEqual(exporter.public_export_accounts([]), ['ddw26','kbyg'])
        self.assertEqual(exporter.public_export_accounts(['kbyg']), ['kbyg'])
        for family in exporter.HISTORICAL_ACCOUNTS:
            with self.assertRaises(SystemExit):
                exporter.main('/intentionally/nonexistent/staging', ['ddw26',family])

    def test_default_does_not_read_or_overwrite_historical_manuscripts(self):
        with tempfile.TemporaryDirectory() as td:
            out=pathlib.Path(td)
            (out/'data').mkdir()
            (out/'render-kit').mkdir()
            entries=[{'id':f'fictional-{a}', 'sources_slug': {'account': a, 'slug':'fictional'},
                      'long_form':{'kind':'unpublished_essay','essay_path':'fixture/article.json'}}
                     for a in exporter.ACCOUNTS]
            (out/'render-kit/article_registry.json').write_text(json.dumps({'entries':entries}))
            (out/'fixture').mkdir()
            (out/'fixture/article.json').write_text('{}')
            (out/'fixture/article.md').write_text('fictional')
            original='UNCHANGED'
            for acc in exporter.HISTORICAL_ACCOUNTS:
                (out/f'data/essays-{acc}.json').write_text(original)
            def capture(entry, staging, slugs, problems):
                self.assertNotIn(entry['sources_slug']['account'],exporter.HISTORICAL_ACCOUNTS)
                return {'id':'d1','test':entry['sources_slug']['account']}
            with patch.object(exporter,'OUT',str(out)),patch.object(exporter,'export_one',side_effect=capture) as export:
                self.assertEqual(exporter.main(str(out),[]),0)
                self.assertEqual(export.call_count,2)
            for acc in exporter.HISTORICAL_ACCOUNTS:
                self.assertEqual((out/f'data/essays-{acc}.json').read_text(),original)
            for acc in ['ddw26','kbyg']:
                self.assertEqual(json.loads((out/f'data/essays-{acc}.json').read_text())['posts'][0]['test'],acc)

if __name__ == '__main__': unittest.main()
