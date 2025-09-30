export async function loader() {
	// This loader will only run if the layout's loader passes
	// The layout already handles authentication, so we can trust that
	// the user is authenticated when this component renders
	return null;
}

export default function AdminPage() {
	return (
		<div className="p-8 max-w-6xl mx-auto">
			<h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
			<div className="mt-8">
				<h2 className="text-2xl font-semibold text-gray-800 mb-4">
					Welcome to the Admin Area
				</h2>
				<p className="mb-4 text-gray-700 leading-relaxed">
					This is a protected area that requires basic authentication.
				</p>
				<p className="mb-4 text-gray-700 leading-relaxed">
					You can only see this page if you provided the correct credentials:
				</p>
				<ul className="bg-gray-100 p-4 rounded-lg my-4">
					<li className="mb-2">
						Username:{" "}
						<code className="bg-gray-200 px-2 py-1 rounded font-mono text-sm">
							admin
						</code>
					</li>
					<li>
						Password:{" "}
						<code className="bg-gray-200 px-2 py-1 rounded font-mono text-sm">
							password
						</code>
					</li>
				</ul>

				<div className="my-8">
					<h3 className="text-xl font-semibold text-gray-800 mb-4">
						Admin Features
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
						<div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
							<h4 className="text-lg font-medium text-gray-800 mb-2">
								User Management
							</h4>
							<p className="text-gray-600 text-sm">
								Manage user accounts and permissions
							</p>
						</div>
						<div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
							<h4 className="text-lg font-medium text-gray-800 mb-2">
								System Settings
							</h4>
							<p className="text-gray-600 text-sm">
								Configure application settings
							</p>
						</div>
						<div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
							<h4 className="text-lg font-medium text-gray-800 mb-2">
								Analytics
							</h4>
							<p className="text-gray-600 text-sm">
								View system analytics and reports
							</p>
						</div>
						<div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
							<h4 className="text-lg font-medium text-gray-800 mb-2">
								Security
							</h4>
							<p className="text-gray-600 text-sm">
								Monitor security events and logs
							</p>
						</div>
					</div>
				</div>

				<div className="my-8">
					<h3 className="text-xl font-semibold text-gray-800 mb-4">
						Quick Actions
					</h3>
					<div className="flex flex-wrap gap-4 mt-4">
						<button
							type="button"
							className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors duration-200"
						>
							Add User
						</button>
						<button
							type="button"
							className="px-6 py-3 bg-gray-600 text-white rounded-md font-medium hover:bg-gray-700 transition-colors duration-200"
						>
							View Logs
						</button>
						<button
							type="button"
							className="px-6 py-3 bg-yellow-500 text-gray-900 rounded-md font-medium hover:bg-yellow-600 transition-colors duration-200"
						>
							System Backup
						</button>
						<button
							type="button"
							className="px-6 py-3 bg-red-600 text-white rounded-md font-medium hover:bg-red-700 transition-colors duration-200"
						>
							Emergency Stop
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
