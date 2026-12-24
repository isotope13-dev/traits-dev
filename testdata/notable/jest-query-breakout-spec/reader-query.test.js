/**
 * Tests for the query-string guard. Each attacker-shaped URL must come back escaped.
 */

jest.mock( '@wordpress/data', () => ( {
	dispatch: () => ( { resetEditorBlocks: jest.fn() } ),
} ) );

describe( 'query guard', () => {
	it( 'keeps an injected event handler escaped', () => {
		window.history.replaceState( {}, '', '/wp-admin/post-new.php?title=x%22%20onerror%3dalert%281%29' );
		expect( readTitle() ).toBe( 'x&quot; onerror=alert(1)' );
	} );
} );
