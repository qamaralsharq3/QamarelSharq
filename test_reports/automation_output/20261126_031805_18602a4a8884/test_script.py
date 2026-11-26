async def run_test(page, output_dir, page_url):
    try:
        await page.set_viewport_size({'width':390,'height':844})
        await page.goto('https://open-link-13--3ery628s.preview.emergentagent.com',wait_until='networkidle')
        await page.wait_for_selector('[data-testid="product-heading"]',timeout=8000)
        await page.locator('[data-testid="share-link-top-btn"]').click()
        await page.wait_for_timeout(300)
        toast_count=await page.locator('[data-sonner-toast]').count()
        print('PASS: share action displayed feedback' if toast_count else 'FINDING: share action displayed no toast feedback')
        # Check actionable header controls are fully inside viewport.
        boxes=await page.evaluate("""() => Array.from(document.querySelectorAll('[data-testid="brand-title"],[data-testid="language-switcher"],[data-testid="share-link-top-btn"]')).map(e=>({id:e.dataset.testid,left:e.getBoundingClientRect().left,right:e.getBoundingClientRect().right}))""")
        outside=[b for b in boxes if b['left'] < 0 or b['right'] > window.innerWidth]
        if outside: print('FINDING: mobile header controls clipped:',outside)
        else: print('PASS: mobile header controls fit viewport')
    except AssertionError as e: print(f'FINDING: assertion failed: {e}')
    except Exception as e: print(f'FINDING: test execution failed: {e}')
